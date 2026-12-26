using FluentValidation;
using FluentValidation.Results;
using Matchi.Application.Common.Interfaces;
using Matchi.Application.Features.Providers;
using Matchi.Application.Notifications;
using Matchi.Domain.Interfaces;
using MediatR;

namespace Matchi.Application.Features.Executions.Commands.CompleteServiceExecution;

public sealed record CompleteServiceExecutionCommand(long ExecutionId) : IRequest<string>;

public sealed class CompleteServiceExecutionCommandHandler : IRequestHandler<CompleteServiceExecutionCommand, string>
{
    private readonly ICurrentUserService _currentUserService;
    private readonly IServiceExecutionRepository _executions;
    private readonly INotificationService _notifications;
    private readonly NotificationRecipientResolver _recipients;

    public CompleteServiceExecutionCommandHandler(
        ICurrentUserService currentUserService,
        IServiceExecutionRepository executions,
        INotificationService notifications,
        NotificationRecipientResolver recipients)
    {
        _currentUserService = currentUserService;
        _executions = executions;
        _notifications = notifications;
        _recipients = recipients;
    }

    public async Task<string> Handle(CompleteServiceExecutionCommand command, CancellationToken cancellationToken)
    {
        var userId = Actor.RequireUserId(_currentUserService);
        var execution = await _executions.GetTrackedForStartCompleteAsync(
            command.ExecutionId,
            userId,
            cancellationToken);

        if (execution is null)
            throw new KeyNotFoundException("Execution was not found.");

        try
        {
            execution.ReportCompletion();
        }
        catch (InvalidOperationException ex)
        {
            throw new ValidationException(new[] { new ValidationFailure("executionId", ex.Message) });
        }

        await _executions.SaveChangesAsync(cancellationToken);

        var parties = await _recipients.ExecutionPartyUserIdsAsync(execution, cancellationToken);
        await _notifications.NotifyManyAsync(
            parties,
            NotificationCatalog.ExecutionAwaitingCustomerConfirmation(execution.Id),
            cancellationToken,
            excludeUserId: userId);

        return execution.Status;
    }
}


public sealed record ConfirmServiceExecutionCommand(long ExecutionId) : IRequest<string>;

public sealed class ConfirmServiceExecutionCommandHandler
    : IRequestHandler<ConfirmServiceExecutionCommand, string>
{
    private readonly ICurrentUserService _currentUserService;
    private readonly IServiceExecutionRepository _executions;

    public ConfirmServiceExecutionCommandHandler(
        ICurrentUserService currentUserService,
        IServiceExecutionRepository executions)
    {
        _currentUserService = currentUserService;
        _executions = executions;
    }

    public async Task<string> Handle(
        ConfirmServiceExecutionCommand command,
        CancellationToken cancellationToken)
    {
        var userId = Actor.RequireUserId(_currentUserService);
        var execution = await _executions.GetTrackedForCustomerAsync(
            command.ExecutionId,
            userId,
            cancellationToken);

        if (execution is null)
            throw new KeyNotFoundException("Execution was not found.");

        try
        {
            execution.ConfirmCompletion();
        }
        catch (InvalidOperationException ex)
        {
            throw new ValidationException(new[] { new ValidationFailure("executionId", ex.Message) });
        }

        await _executions.SaveChangesAsync(cancellationToken);
        return execution.Status;
    }
}
