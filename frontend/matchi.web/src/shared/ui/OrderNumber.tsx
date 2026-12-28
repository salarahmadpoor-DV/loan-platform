import { Stack, Typography } from "@mui/material";
import { getLocale, t } from "../i18n";

type OrderNumberProps = {
  value: number;
  compact?: boolean;
};

export function OrderNumber({ value, compact = false }: OrderNumberProps) {
  const formatted = new Intl.NumberFormat(getLocale(), { maximumFractionDigits: 0 }).format(value);

  return (
    <Stack spacing={compact ? 0 : 0.25} sx={{ minWidth: 0, alignItems: "flex-start" }}>
      <Typography variant="caption" color="text.secondary" fontWeight={500}>
        {t("common.orderNumber")}
      </Typography>
      <Typography
        component="span"
        variant={compact ? "body2" : "h6"}
        fontWeight={800}
        color="primary.main"
        sx={{
          direction: "ltr",
          fontFamily: '"Roboto Mono", "SFMono-Regular", Consolas, monospace',
          fontVariantNumeric: "tabular-nums",
          letterSpacing: "0.04em",
          lineHeight: 1.35,
        }}
      >
        {formatted}
      </Typography>
    </Stack>
  );
}
