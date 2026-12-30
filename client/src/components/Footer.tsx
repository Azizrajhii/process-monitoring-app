import Box from '@mui/material/Box';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import Link from '@mui/material/Link';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import GitHubIcon from '@mui/icons-material/GitHub';
import { Link as RouterLink } from 'react-router-dom';
import BrandLogo, { APP_NAME } from './landing/BrandLogo';

const columns = [
  {
    title: 'Plateforme',
    links: [
      { label: 'Fonctionnalités', href: '/#features' },
      { label: 'Rôles', href: '/#roles' },
      { label: 'Méthode', href: '/#method' },
      { label: 'FAQ', href: '/#faq' },
    ],
  },
  {
    title: 'Accès',
    links: [
      { label: 'Se connecter', to: '/signin' },
      { label: 'Créer un compte', to: '/signup' },
      { label: 'Mot de passe oublié', to: '/forgot-password' },
    ],
  },
];

const linkSx = {
  color: 'rgba(203, 213, 225, 0.75)',
  textDecoration: 'none',
  fontSize: '0.92rem',
  width: 'fit-content',
  transition: 'color 0.25s, transform 0.25s',
  '&:hover': { color: '#fff', transform: 'translateX(3px)' },
};

export default function Footer() {
  return (
    <Box
      id="footer"
      component="footer"
      sx={{
        position: 'relative',
        overflow: 'hidden',
        color: '#fff',
        bgcolor: '#060c1e',
        pt: { xs: 8, md: 10 },
        pb: 4,
      }}
    >
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '1px',
          background: 'linear-gradient(90deg, transparent, rgba(96,165,250,0.6), rgba(34,211,238,0.6), transparent)',
        }}
      />
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          width: 600,
          height: 600,
          bottom: -380,
          left: '50%',
          ml: '-300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(59,130,246,0.25), transparent 65%)',
          filter: 'blur(40px)',
          pointerEvents: 'none',
        }}
      />
      <Container maxWidth="lg" sx={{ position: 'relative' }}>
        <Grid container spacing={{ xs: 5, md: 8 }}>
          <Grid size={{ xs: 12, md: 5 }}>
            <BrandLogo light />
            <Typography sx={{ mt: 2.5, color: 'rgba(203, 213, 225, 0.75)', maxWidth: 380, lineHeight: 1.7 }}>
              La plateforme de pilotage qualité qui réunit mesures, capabilité, alertes et actions correctives pour
              les équipes terrain et management.
            </Typography>
          </Grid>
          {columns.map((column) => (
            <Grid size={{ xs: 6, md: 2.5 }} key={column.title}>
              <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '0.95rem' }}>{column.title}</Typography>
              <Stack spacing={1.3}>
                {column.links.map((link) =>
                  'to' in link ? (
                    <Link key={link.label} component={RouterLink} to={link.to} sx={linkSx}>
                      {link.label}
                    </Link>
                  ) : (
                    <Link key={link.label} href={link.href} sx={linkSx}>
                      {link.label}
                    </Link>
                  ),
                )}
              </Stack>
            </Grid>
          ))}
          <Grid size={{ xs: 12, md: 2 }}>
            <Typography sx={{ fontWeight: 700, mb: 2, fontSize: '0.95rem' }}>Projet</Typography>
            <IconButton
              href="https://github.com/Azizrajhii/process-monitoring-app"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              sx={{
                color: '#fff',
                border: '1px solid rgba(255,255,255,0.18)',
                transition: 'transform 0.3s, background 0.3s',
                '&:hover': { background: 'rgba(255,255,255,0.1)', transform: 'translateY(-3px)' },
              }}
            >
              <GitHubIcon fontSize="small" />
            </IconButton>
          </Grid>
        </Grid>

        <Box
          sx={{
            mt: { xs: 6, md: 8 },
            pt: 3,
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 1,
            justifyContent: 'space-between',
            alignItems: { xs: 'flex-start', sm: 'center' },
          }}
        >
          <Typography variant="body2" sx={{ color: 'rgba(148, 163, 184, 0.8)' }}>
            © {new Date().getFullYear()} {APP_NAME}. Tous droits réservés.
          </Typography>
          <Link href="#top" sx={{ ...linkSx, fontSize: '0.85rem' }}>
            Retour en haut ↑
          </Link>
        </Box>
      </Container>
    </Box>
  );
}
