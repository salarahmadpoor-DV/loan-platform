import {
  AppBar,
  Box,
  Button,
  Divider,
  Drawer,
  IconButton,
  List,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import DashboardOutlinedIcon from "@mui/icons-material/DashboardOutlined";
import PeopleOutlineIcon from "@mui/icons-material/PeopleOutline";
import AssignmentOutlinedIcon from "@mui/icons-material/AssignmentOutlined";
import HandshakeOutlinedIcon from "@mui/icons-material/HandshakeOutlined";
import FactCheckOutlinedIcon from "@mui/icons-material/FactCheckOutlined";
import MenuIcon from "@mui/icons-material/Menu";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import { useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useTheme } from "@mui/material/styles";
import { useAuth } from "../shared/auth/AuthProvider";

const DRAWER_WIDTH = 264;

const navigation = [
  { label: "داشبورد", path: "/admin/dashboard", icon: <DashboardOutlinedIcon /> },
  { label: "مدیریت درخواست‌ها", path: "/admin/requests", icon: <AssignmentOutlinedIcon /> },
  { label: "مدیریت کاربران", path: "/admin/users", icon: <PeopleOutlineIcon /> },
  { label: "پیشنهادها و معاملات", path: "/admin/transactions", icon: <HandshakeOutlinedIcon /> },
  { label: "گزارش‌ها و نظارت", path: "/admin/audit", icon: <FactCheckOutlinedIcon /> },
];

export function AdminLayout() {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const drawerContent = (
    <Box sx={{ height: "100%", display: "flex", flexDirection: "column" }}>
      <Box sx={{ px: 2.5, py: 2.25 }}>
        <Typography variant="h6" fontWeight={900} color="primary.main">Matchi Admin</Typography>
        <Typography variant="caption" color="text.secondary">مدیریت و نظارت سامانه</Typography>
      </Box>
      <Divider />
      <List sx={{ px: 1.25, py: 1.5, flexGrow: 1 }}>
        {navigation.map((item) => {
          const selected = location.pathname === item.path ||
            (item.path !== "/admin/dashboard" && location.pathname.startsWith(item.path));
          return (
            <ListItemButton
              key={item.path}
              component={NavLink}
              to={item.path}
              selected={selected}
              onClick={() => setMobileOpen(false)}
              sx={{ borderRadius: 2, mb: 0.5, minHeight: 46 }}
            >
              <ListItemIcon sx={{ minWidth: 40, color: selected ? "primary.main" : "text.secondary" }}>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: 14, fontWeight: selected ? 700 : 500 }} />
            </ListItemButton>
          );
        })}
      </List>
      <Divider />
      <Box sx={{ p: 2 }}>
        <Typography variant="body2" fontWeight={700} noWrap>{user?.mobile || "کاربر مدیر"}</Typography>
        <Typography variant="caption" color="text.secondary">
          {(user?.roles ?? []).filter((role) => role === "ADMIN" || role === "SUPERADMIN").join(" · ")}
        </Typography>
        <Button
          fullWidth
          color="inherit"
          startIcon={<LogoutOutlinedIcon />}
          onClick={logout}
          sx={{ mt: 1.5, justifyContent: "flex-start" }}
        >
          خروج از حساب
        </Button>
      </Box>
    </Box>
  );

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "background.default" }}>
      <AppBar
        position="fixed"
        elevation={0}
        color="inherit"
        sx={{
          width: { md: `calc(100% - ${DRAWER_WIDTH}px)` },
          mr: { md: `${DRAWER_WIDTH}px` },
          borderBottom: 1,
          borderColor: "divider",
          bgcolor: "background.paper",
        }}
      >
        <Toolbar sx={{ gap: 1.5, minHeight: 64 }}>
          {!isDesktop && (
            <IconButton edge="start" aria-label="باز کردن منوی مدیریت" onClick={() => setMobileOpen(true)}>
              <MenuIcon />
            </IconButton>
          )}
          <Typography variant="subtitle1" fontWeight={800} sx={{ flexGrow: 1 }}>پنل مدیریت Matchi</Typography>
          <Typography variant="caption" color="text.secondary" sx={{ display: { xs: "none", sm: "block" } }}>
            محیط مدیریت
          </Typography>
        </Toolbar>
      </AppBar>

      <Box component="nav" aria-label="منوی مدیریت">
        {isDesktop ? (
          <Drawer
            variant="permanent"
            anchor="right"
            open
            PaperProps={{ sx: { width: DRAWER_WIDTH, boxSizing: "border-box", borderLeft: 1, borderColor: "divider" } }}
          >
            {drawerContent}
          </Drawer>
        ) : (
          <Drawer
            variant="temporary"
            anchor="right"
            open={mobileOpen}
            onClose={() => setMobileOpen(false)}
            ModalProps={{ keepMounted: true }}
            PaperProps={{ sx: { width: DRAWER_WIDTH, maxWidth: "85vw" } }}
          >
            {drawerContent}
          </Drawer>
        )}
      </Box>

      <Box component="main" sx={{ mr: { md: `${DRAWER_WIDTH}px` }, pt: "64px", minHeight: "100vh" }}>
        <Box sx={{ width: "100%", maxWidth: 1440, mx: "auto", p: { xs: 2, sm: 3, lg: 4 } }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
