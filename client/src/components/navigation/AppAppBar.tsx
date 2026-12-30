import * as React from 'react';
import { styled, alpha } from '@mui/material/styles';
import Box from '@mui/material/Box';
import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Button from '@mui/material/Button';
import Badge from '@mui/material/Badge';
import Chip from '@mui/material/Chip';
import IconButton from '@mui/material/IconButton';
import Container from '@mui/material/Container';
import Divider from '@mui/material/Divider';
import List from '@mui/material/List';
import ListItem from '@mui/material/ListItem';
import ListItemText from '@mui/material/ListItemText';
import MenuItem from '@mui/material/MenuItem';
import Menu from '@mui/material/Menu';
import Drawer from '@mui/material/Drawer';
import Typography from '@mui/material/Typography';
import MenuIcon from '@mui/icons-material/Menu';
import NotificationsRoundedIcon from '@mui/icons-material/NotificationsRounded';
import CloseRoundedIcon from '@mui/icons-material/CloseRounded';
import LogoutIcon from '@mui/icons-material/Logout';
import ColorModeIconDropdown from '../../theme/ColorModeIconDropdown';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useRealtimeNotifications } from '../../context/RealtimeNotificationsContext';
import { defaultDashboardByRole, menuByRole, profilePathByRole } from './menuByRole';
import { sideMenuWidth } from './SideMenu';
import BrandLogo, { brandGradient } from '../landing/BrandLogo';

const ROLE_LABELS: Record<string, string> = {
  operator: 'Operateur',
  quality: 'Manager Qualite',
  manager: 'Manager',
};

const ROLE_COLORS: Record<string, 'default' | 'primary' | 'secondary' | 'info'> = {
  operator: 'default',
  quality: 'info',
  manager: 'primary',
};

const publicNavItems = [
  { label: 'Fonctionnalités', href: '#features' },
  { label: 'Rôles', href: '#roles' },
  { label: 'Méthode', href: '#method' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#footer' },
];

const StyledToolbar = styled(Toolbar)(({ theme }) => ({
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  flexShrink: 0,
  borderRadius: `calc(${theme.shape.borderRadius}px + 8px)`,
  backdropFilter: 'blur(24px)',
  border: '1px solid',
  borderColor: (theme.vars || theme).palette.divider,
  backgroundColor: theme.vars
    ? `rgba(${theme.vars.palette.background.defaultChannel} / 0.4)`
    : alpha(theme.palette.background.default, 0.4),
  boxShadow: (theme.vars || theme).shadows[1],
  padding: '8px 12px',
  transition: 'background-color 0.4s, border-color 0.4s, box-shadow 0.4s',
}));

export default function AppAppBar() {
  const [open, setOpen] = React.useState(false);
  const [notificationsAnchorEl, setNotificationsAnchorEl] = React.useState<null | HTMLElement>(null);
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const { unreadCount, notifications, clearUnread, markAllAsRead } = useRealtimeNotifications();
  const [scrolled, setScrolled] = React.useState(false);

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Sur la page publique, la barre reste sombre et transparente au-dessus du hero
  const overHero = !user && !scrolled;

  const toggleDrawer = (newOpen: boolean) => () => {
    setOpen(newOpen);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNotificationsPath = () => {
    if (!user) return '/signin';
    if (user.role === 'operator') return '/operator/alerts';
    if (user.role === 'quality') return '/quality/alerts';
    return '/manager/audit';
  };

  const handleNotificationsClick = () => {
    clearUnread();
    navigate(getNotificationsPath());
  };

  const openNotificationsMenu = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationsAnchorEl(event.currentTarget);
  };

  const closeNotificationsMenu = () => {
    setNotificationsAnchorEl(null);
  };

  const navItems = user
    ? menuByRole[user.role].map((item) => ({ label: item.label, href: item.path }))
    : publicNavItems;

  return (
    <AppBar
      position="fixed"
      enableColorOnDark
      data-mui-color-scheme={overHero ? 'dark' : undefined}
      sx={{
        boxShadow: 0,
        bgcolor: 'transparent',
        backgroundImage: 'none',
        mt: 'calc(var(--template-frame-height, 0px) + 20px)',
        ...(user && {
          ml: { md: `${sideMenuWidth}px` },
          width: { md: `calc(100% - ${sideMenuWidth}px)` },
        }),
      }}
    >
      <Container maxWidth="xl">
        <StyledToolbar
          variant="dense"
          disableGutters
          sx={
            overHero
              ? { backgroundColor: 'rgba(6, 12, 30, 0.25)', borderColor: 'rgba(255, 255, 255, 0.1)', boxShadow: 'none' }
              : !user
                ? { boxShadow: '0 12px 40px -18px rgba(15, 23, 42, 0.35)' }
                : undefined
          }
        >
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center', px: 0 }}>
            <BrandLogo size="small" onClick={() => navigate(user ? defaultDashboardByRole[user.role] : '/')} />
            <Box sx={{ display: { xs: 'none', md: user ? 'none' : 'flex' }, ml: 3, gap: 0.5 }}>
              {navItems.map((item) => (
                <Button
                  key={item.label}
                  component={item.href.startsWith('#') ? 'a' : 'button'}
                  href={item.href.startsWith('#') ? item.href : undefined}
                  onClick={
                    item.href.startsWith('#')
                      ? undefined
                      : () => navigate(item.href)
                  }
                  variant="text"
                  size="small"
                  sx={{
                    minWidth: 0,
                    position: 'relative',
                    color: 'text.secondary',
                    fontWeight: 600,
                    '&::after': {
                      content: '""',
                      position: 'absolute',
                      left: 10,
                      right: 10,
                      bottom: 2,
                      height: 2,
                      borderRadius: 2,
                      background: brandGradient,
                      transform: 'scaleX(0)',
                      transition: 'transform 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                    },
                    '&:hover': { color: 'text.primary', background: 'none' },
                    '&:hover::after': { transform: 'scaleX(1)' },
                  }}
                >
                  {item.label}
                </Button>
              ))}
            </Box>
          </Box>
          <Box
            sx={{
              display: { xs: 'none', md: 'flex' },
              gap: 1,
              alignItems: 'center',
            }}
          >
            {user ? (
              <>
                <Chip
                  label={ROLE_LABELS[user.role] ?? user.role}
                  color={ROLE_COLORS[user.role] ?? 'default'}
                  size="small"
                  variant="outlined"
                />
                <Typography variant="body2" sx={{ color: 'text.primary', fontWeight: 600 }}>
                  <Box
                    component="button"
                    onClick={() => navigate(profilePathByRole[user.role])}
                    sx={{
                      background: 'none',
                      border: 0,
                      p: 0,
                      m: 0,
                      color: 'inherit',
                      font: 'inherit',
                      fontWeight: 'inherit',
                      cursor: 'pointer',
                    }}
                  >
                    {user.fullName}
                  </Box>
                </Typography>
                <IconButton size="small" onClick={openNotificationsMenu} title="Notifications">
                  <Badge color="error" badgeContent={unreadCount} max={99} invisible={unreadCount === 0}>
                    <NotificationsRoundedIcon fontSize="small" />
                  </Badge>
                </IconButton>
                <Menu
                  anchorEl={notificationsAnchorEl}
                  open={Boolean(notificationsAnchorEl)}
                  onClose={closeNotificationsMenu}
                  transformOrigin={{ horizontal: 'right', vertical: 'top' }}
                  anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
                  PaperProps={{ sx: { width: 360, maxWidth: '90vw', p: 1 } }}
                >
                  <Box sx={{ px: 1.2, py: 0.6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <Typography variant="subtitle2" fontWeight={700}>Notifications</Typography>
                    <Button size="small" onClick={markAllAsRead}>Tout marquer lu</Button>
                  </Box>
                  <Divider sx={{ my: 0.5 }} />
                  {notifications.length === 0 ? (
                    <MenuItem disabled>Aucune notification recente</MenuItem>
                  ) : (
                    <List dense sx={{ py: 0, maxHeight: 320, overflowY: 'auto' }}>
                      {notifications.map((item) => (
                        <ListItem key={item.id} disableGutters>
                          <ListItemText
                            primary={item.message}
                            secondary={new Date(item.createdAt).toLocaleString('fr-FR')}
                            slotProps={{
                              primary: { variant: 'body2' },
                              secondary: { variant: 'caption' },
                            }}
                          />
                        </ListItem>
                      ))}
                    </List>
                  )}
                  <Divider sx={{ my: 0.5 }} />
                  <MenuItem onClick={() => {
                    closeNotificationsMenu();
                    handleNotificationsClick();
                  }}>
                    Voir page notifications
                  </MenuItem>
                </Menu>
                <IconButton size="small" onClick={handleLogout} title="Se deconnecter">
                  <LogoutIcon fontSize="small" />
                </IconButton>
              </>
            ) : (
              <>
                <Button
                  variant="text"
                  size="small"
                  onClick={() => navigate('/signin')}
                  sx={{ color: 'text.primary', fontWeight: 600 }}
                >
                  Se connecter
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => navigate('/signup')}
                  sx={{
                    px: 2,
                    borderRadius: 99,
                    color: '#fff',
                    fontWeight: 700,
                    border: 0,
                    background: brandGradient,
                    boxShadow: '0 8px 20px -8px rgba(59, 130, 246, 0.8)',
                    '&:hover': { background: brandGradient, filter: 'brightness(1.08)' },
                  }}
                >
                  Commencer
                </Button>
              </>
            )}
            <ColorModeIconDropdown />
          </Box>
          <Box sx={{ display: { xs: 'flex', md: 'none' }, gap: 1 }}>
            <ColorModeIconDropdown size="medium" />
            <IconButton aria-label="Menu button" onClick={toggleDrawer(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="top"
              open={open}
              onClose={toggleDrawer(false)}
              PaperProps={{
                sx: {
                  top: 'var(--template-frame-height, 0px)',
                },
              }}
            >
              <Box sx={{ p: 2, backgroundColor: 'background.default' }}>
                <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <IconButton onClick={toggleDrawer(false)}>
                    <CloseRoundedIcon />
                  </IconButton>
                </Box>
                {navItems.map((item) => (
                  <MenuItem
                    key={item.label}
                    component={item.href.startsWith('#') ? 'a' : 'button'}
                    href={item.href.startsWith('#') ? item.href : undefined}
                    onClick={() => {
                      if (!item.href.startsWith('#')) {
                        navigate(item.href);
                      }
                      setOpen(false);
                    }}
                  >
                    {item.label}
                  </MenuItem>
                ))}
                <Divider sx={{ my: 3 }} />
                {user ? (
                  <>
                    <MenuItem>
                      <Chip
                        label={ROLE_LABELS[user.role] ?? user.role}
                        color={ROLE_COLORS[user.role] ?? 'default'}
                        size="small"
                        variant="outlined"
                      />
                      <Typography variant="body2" sx={{ ml: 1, fontWeight: 600 }}>
                        {user.fullName}
                      </Typography>
                    </MenuItem>
                    <MenuItem>
                      <Button color="primary" variant="text" fullWidth onClick={() => {
                        navigate(profilePathByRole[user.role]);
                        setOpen(false);
                      }}>
                        Profil
                      </Button>
                    </MenuItem>
                    <MenuItem>
                      <Button color="info" variant="text" fullWidth onClick={() => {
                        handleNotificationsClick();
                        setOpen(false);
                      }}>
                        Notifications ({unreadCount})
                      </Button>
                    </MenuItem>
                    <MenuItem>
                      <Button color="error" variant="outlined" fullWidth startIcon={<LogoutIcon />} onClick={() => {
                        handleLogout();
                        setOpen(false);
                      }}>
                        Se deconnecter
                      </Button>
                    </MenuItem>
                  </>
                ) : (
                  <>
                    <MenuItem>
                      <Button color="primary" variant="contained" fullWidth onClick={() => {
                        navigate('/signup');
                        setOpen(false);
                      }}>
                        Créer un compte
                      </Button>
                    </MenuItem>
                    <MenuItem>
                      <Button color="primary" variant="outlined" fullWidth onClick={() => {
                        navigate('/signin');
                        setOpen(false);
                      }}>
                        Se connecter
                      </Button>
                    </MenuItem>
                  </>
                )}
              </Box>
            </Drawer>
          </Box>
        </StyledToolbar>
      </Container>
    </AppBar>
  );
}