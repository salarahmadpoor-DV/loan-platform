import { Alert, Paper, Stack, Typography } from "@mui/material";
import { useLocation } from "react-router-dom";

const sectionTitles: Record<string, string> = {
  requests: "مدیریت درخواست‌ها",
  users: "مدیریت کاربران",
  transactions: "پیشنهادها و معاملات",
  audit: "گزارش‌ها و نظارت",
};

export function AdminSectionPlaceholderPage() {
  const { pathname } = useLocation();
  const section = pathname.split("/")[2] ?? "";
  const title = sectionTitles[section] ?? "بخش مدیریت";

  return (
    <Stack spacing={2}>
      <Typography variant="h5" fontWeight={900}>{title}</Typography>
      <Paper variant="outlined" sx={{ p: 3, borderRadius: 3 }}>
        <Alert severity="info">
          ساختار این بخش در حال آماده‌سازی است. پس از تکمیل APIهای مدیریتی، امکانات و داده‌های واقعی در این صفحه قرار می‌گیرند.
        </Alert>
      </Paper>
    </Stack>
  );
}
