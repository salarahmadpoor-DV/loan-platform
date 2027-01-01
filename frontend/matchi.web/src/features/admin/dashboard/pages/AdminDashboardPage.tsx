import {
  Alert,
  Box,
  Card,
  CardContent,
  Grid,
  Stack,
  Typography,
} from "@mui/material";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";

const sections = [
  {
    title: "درخواست‌ها",
    description: "مشاهده، بررسی و پیگیری درخواست‌های ثبت‌شده",
    icon: <AssignmentOutlinedIcon fontSize="large" />,
  },
  {
    title: "کاربران",
    description: "مدیریت حساب‌ها و وضعیت کاربران سامانه",
    icon: <PeopleOutlineIcon fontSize="large" />,
  },
  {
    title: "پیشنهادها و معاملات",
    description: "نظارت بر پیشنهادها و روند انجام معاملات",
    icon: <HandshakeOutlinedIcon fontSize="large" />,
  },
  {
    title: "گزارش‌ها و Audit",
    description: "بررسی رویدادها و فعالیت‌های مدیریتی",
    icon: <FactCheckOutlinedIcon fontSize="large" />,
  },
];

export function AdminDashboardPage() {
  return (
    <Stack spacing={3}>
      <BoxHeader />
      <Alert severity="info">
        این داشبورد در حال حاضر اسکلت رابط کاربری است؛ آمار و اطلاعات واقعی پس از اتصال APIهای مدیریتی نمایش داده می‌شوند.
      </Alert>
      <Grid container spacing={2.5}>
        {sections.map((section) => (
          <Grid item xs={12} sm={6} lg={3} key={section.title}>
            <Card variant="outlined" sx={{ height: "100%", borderRadius: 3 }}>
              <CardContent sx={{ p: 2.5 }}>
                <Stack spacing={2}>
                  <Typography color="primary.main">{section.icon}</Typography>
                  <Typography variant="subtitle1" fontWeight={800}>{section.title}</Typography>
                  <Typography variant="body2" color="text.secondary">{section.description}</Typography>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Stack>
  );
}

function BoxHeader() {
  return (
    <Stack spacing={0.75}>
      <Typography variant="h5" fontWeight={900}>داشبورد مدیریت</Typography>
      <Typography variant="body2" color="text.secondary">
        نمای کلی برای کنترل و نظارت بر فعالیت‌های Matchi
      </Typography>
    </Stack>
  );
}
