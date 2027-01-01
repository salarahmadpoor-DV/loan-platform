import { Navigate, Route, Routes } from "react-router-dom";
import { LoginPage } from "../features/auth/pages/LoginPage";
import { AdminDashboardPage } from "../features/admin/dashboard/pages/AdminDashboardPage";
import { AdminSectionPlaceholderPage } from "../features/admin/shared/pages/AdminSectionPlaceholderPage";
import { ProviderJoinPage } from "../features/auth/pages/ProviderJoinPage";
import { ProviderOnboardPage } from "../features/provider/profile/pages/ProviderOnboardPage";
import { ProviderOfferingsPage } from "../features/provider/offerings/pages/ProviderOfferingsPage";
import { DealDetailPage } from "../features/customer/deals/pages/DealDetailPage";
import { DealListPage } from "../features/customer/deals/pages/DealListPage";
import { CustomerDashboardPage } from "../features/customer/dashboard/pages/CustomerDashboardPage";
import { RequestMatchesPage } from "../features/customer/matching/pages/RequestMatchesPage";
import { ProposalDetailPage } from "../features/customer/proposals/pages/ProposalDetailPage";
import { RequestProposalsPage } from "../features/customer/proposals/pages/RequestProposalsPage";
import { CreateRequestPage } from "../features/customer/requests/create/pages/CreateRequestPage";
import { RequestDetailPage } from "../features/customer/requests/pages/RequestDetailPage";
import { RequestListPage } from "../features/customer/requests/pages/RequestListPage";
import { ReviewListPage } from "../features/customer/reviews/pages/ReviewListPage";
import { ProviderDashboardPage } from "../features/provider/dashboard/pages/ProviderDashboardPage";
import { ProviderDealListPage } from "../features/provider/deals/pages/ProviderDealListPage";
import { ProviderExecutionListPage } from "../features/provider/executions/pages/ProviderExecutionListPage";
import { ProviderInvitationInboxPage } from "../features/provider/invitations/pages/ProviderInvitationInboxPage";
import { ProviderWorkingBusinessesPage } from "../features/provider/memberships/pages/ProviderWorkingBusinessesPage";
import { ProviderProfilePage } from "../features/provider/profile/pages/ProviderProfilePage";
import { ProviderBusinessCreatePage } from "../features/provider/business/pages/ProviderBusinessCreatePage";
import { ProviderBusinessDashboardPage } from "../features/provider/business/pages/ProviderBusinessDashboardPage";
import { ProviderBusinessInfoPage } from "../features/provider/business/pages/ProviderBusinessInfoPage";
import { ProviderBusinessInvitationsPage } from "../features/provider/business/pages/ProviderBusinessInvitationsPage";
import { ProviderBusinessTeamPage } from "../features/provider/business/pages/ProviderBusinessTeamPage";
import { OwnedBusinessCatalogPage } from "../features/provider/business/pages/OwnedBusinessCatalogPage";
import { ProviderProposalListPage } from "../features/provider/proposals/pages/ProviderProposalListPage";
import { ProviderRequestInboxPage } from "../features/provider/requests/pages/ProviderRequestInboxPage";
import { ProviderReviewListPage } from "../features/provider/reviews/pages/ProviderReviewListPage";
import { ProviderRequestDetailPage } from "../features/provider/requests/pages/ProviderRequestDetailPage";
import { CreateProviderProposalPage } from "../features/provider/proposals/create/pages/CreateProviderProposalPage";
import { NotificationCenterPage } from "../features/notifications/pages/NotificationCenterPage";
import { PlaceholderPage } from "../features/shell/pages/PlaceholderPage";
import { PublicHomePage } from "../features/shell/pages/PublicHomePage";
import { BusinessLayout } from "../layouts/BusinessLayout";
import { CustomerLayout } from "../layouts/CustomerLayout";
import { ProviderLayout } from "../layouts/ProviderLayout";
import { PublicLayout } from "../layouts/PublicLayout";
import { RequireAuth } from "../shared/auth/RequireAuth";
import { RequireAdmin } from "../shared/auth/RequireAdmin";
import { AdminLayout } from "../layouts/AdminLayout";
import { RequireWorkspace } from "../shared/auth/RequireWorkspace";
import { useWorkspaceAccess } from "../shared/auth/useWorkspaceAccess";
import { LoadingState } from "../shared/ui/LoadingState";

function RedirectToDefaultWorkspace() {
  const access = useWorkspaceAccess();
  if (!access.isReady) {
    return <LoadingState />;
  }
  return <Navigate to={access.defaultPath} replace />;
}

export function AppRouter() {
  return (
    <Routes>
      <Route element={<RequireAuth />}>
        <Route element={<RequireAdmin />}>
          <Route path="/admin" element={<AdminLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboardPage />} />
            <Route path="requests" element={<AdminSectionPlaceholderPage />} />
            <Route path="users" element={<AdminSectionPlaceholderPage />} />
            <Route path="transactions" element={<AdminSectionPlaceholderPage />} />
            <Route path="audit" element={<AdminSectionPlaceholderPage />} />
          </Route>
        </Route>
      </Route>
      <Route element={<PublicLayout />}>
        <Route path="/" element={<PublicHomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/join/provider" element={<ProviderJoinPage />} />
        <Route element={<RequireAuth />}>
          <Route path="/provider/onboard" element={<ProviderOnboardPage />} />
        </Route>
      </Route>
      <Route element={<RequireAuth />}>
        <Route element={<RequireWorkspace workspace="customer" />}>
          <Route path="/customer" element={<CustomerLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<CustomerDashboardPage />} />
            <Route path="notifications" element={<NotificationCenterPage />} />
            <Route path="requests" element={<RequestListPage />} />
            <Route path="requests/create" element={<CreateRequestPage />} />
            <Route path="requests/:id" element={<RequestDetailPage />} />
            <Route path="requests/:id/matches" element={<RequestMatchesPage />} />
            <Route path="requests/:requestId/proposals" element={<RequestProposalsPage />} />
            <Route path="proposals/:id" element={<ProposalDetailPage />} />
            <Route path="deals" element={<DealListPage />} />
            <Route path="deals/:id" element={<DealDetailPage />} />
            <Route path="reviews" element={<ReviewListPage />} />
          </Route>
        </Route>
        <Route element={<RequireWorkspace workspace="provider" />}>
          <Route path="/provider" element={<ProviderLayout />}>
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ProviderDashboardPage />} />
            <Route path="notifications" element={<NotificationCenterPage />} />
            <Route path="marketplace" element={<Navigate to="/provider/requests" replace />} />
            <Route path="requests" element={<ProviderRequestInboxPage />} />
            <Route path="requests/:requestId" element={<ProviderRequestDetailPage />} />
            <Route path="requests/:requestId/proposal" element={<CreateProviderProposalPage />} />
            <Route path="proposals" element={<ProviderProposalListPage />} />
            <Route path="deals" element={<ProviderDealListPage />} />
            <Route path="executions" element={<ProviderExecutionListPage />} />
            <Route path="reviews" element={<ProviderReviewListPage />} />
            <Route path="profile" element={<ProviderProfilePage />} />
            <Route path="offerings" element={<ProviderOfferingsPage />} />
            <Route path="invitations" element={<ProviderInvitationInboxPage />} />
            <Route path="businesses" element={<ProviderWorkingBusinessesPage />} />
            <Route path="business" element={<ProviderBusinessDashboardPage />} />
            <Route path="business/create" element={<ProviderBusinessCreatePage />} />
            <Route path="business/info" element={<ProviderBusinessInfoPage />} />
            <Route path="business/providers" element={<ProviderBusinessTeamPage />} />
            <Route path="business/invitations" element={<ProviderBusinessInvitationsPage />} />
            <Route path="business/catalog" element={<OwnedBusinessCatalogPage />} />
          </Route>
        </Route>
        <Route element={<RequireWorkspace workspace="business" />}>
          <Route path="/business" element={<BusinessLayout />}>
            <Route index element={<ProviderBusinessDashboardPage />} />
            <Route path="notifications" element={<NotificationCenterPage />} />
            <Route path="info" element={<ProviderBusinessInfoPage />} />
            <Route path="members" element={<ProviderBusinessTeamPage />} />
            <Route path="invitations" element={<ProviderBusinessInvitationsPage />} />
            <Route path="catalog" element={<OwnedBusinessCatalogPage />} />
            <Route
              path="executions"
              element={
                <PlaceholderPage
                  title="Executions"
                  description="Business execution and assignment screens are not implemented in this task."
                />
              }
            />
          </Route>
        </Route>
        <Route path="/app" element={<RedirectToDefaultWorkspace />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
