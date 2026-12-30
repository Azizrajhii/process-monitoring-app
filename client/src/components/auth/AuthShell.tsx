import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import ArrowBackRoundedIcon from '@mui/icons-material/ArrowBackRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ShowChartRoundedIcon from '@mui/icons-material/ShowChartRounded';
import { useNavigate } from 'react-router-dom';
import ColorModeIconDropdown from '../../theme/ColorModeIconDropdown';
import BrandLogo, { brandGradient } from '../landing/BrandLogo';

const highlights = [
  'Capabilité Cp / Cpk calculée à chaque mesure',
  'Alertes en temps réel et actions correctives',
  'Tableaux de bord dédiés à chaque rôle',
];

type AuthShellProps = {
  children: React.ReactNode;
  image?: string;
  headline?: string;
  subtitle?: string;
};

export default function AuthShell({
  children,
  image = '/images/factory-robots.jpg',
  headline = 'La qualité de vos processus, pilotée en temps réel.',
  subtitle = 'Rejoignez les équipes terrain, qualité et management qui anticipent les dérives au lieu de les subir.',
}: AuthShellProps) {
  const navigate = useNavigate();

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', bgcolor: 'background.default' }}>
      {/* Panneau visuel */}
      <Box
        sx={{
          display: { xs: 'none', md: 'flex' },
          position: 'relative',
          flex: '0 0 46%',
          maxWidth: 720,
          overflow: 'hidden',
          color: '#fff',
          bgcolor: '#060c1e',
          flexDirection: 'column',
          justifyContent: 'space-between',
          p: 6,
        }}
      >
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            backgroundImage: `url(${image})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            animation: 'pm-kenburns 24s ease-in-out infinite alternate',
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(160deg, rgba(6,12,30,0.92) 0%, rgba(6,12,30,0.7) 50%, rgba(30,58,138,0.75) 100%)',
          }}
        />
        <Box
          aria-hidden
          sx={{
            position: 'absolute',
            width: 460,
            height: 460,
            bottom: -160,
            right: -160,
            borderRadius: '50%',
            background: 'radial-gradient(circle, rgba(34,211,238,0.4), transparent 65%)',
            filter: 'blur(30px)',
            animation: 'pm-blob 16s ease-in-out infinite',
          }}
        />

        <Box sx={{ position: 'relative' }}>
          <BrandLogo light onClick={() => navigate('/')} />
        </Box>

        <Stack spacing={3} sx={{ position: 'relative', maxWidth: 480, animation: 'pm-fade-up 0.9s 0.1s ease both' }}>
          <Typography sx={{ fontFamily: '"Plus Jakarta Sans", Inter, sans-serif', fontWeight: 800, fontSize: '2.4rem', lineHeight: 1.12, letterSpacing: '-0.03em' }}>
            {headline}
          </Typography>
          <Typography sx={{ color: 'rgba(226,232,240,0.85)', lineHeight: 1.7 }}>{subtitle}</Typography>
          <Stack spacing={1.4}>
            {highlights.map((item, index) => (
              <Stack
                key={item}
                direction="row"
                spacing={1.2}
                alignItems="center"
                sx={{ animation: `pm-fade-up 0.7s ${0.3 + index * 0.12}s ease both` }}
              >
                <CheckCircleRoundedIcon sx={{ color: '#4ade80', fontSize: 20 }} />
                <Typography sx={{ fontWeight: 500 }}>{item}</Typography>
              </Stack>
            ))}
          </Stack>
        </Stack>

        <Box
          sx={{
            position: 'relative',
            alignSelf: 'flex-start',
            display: 'flex',
            alignItems: 'center',
            gap: 1.5,
            px: 2,
            py: 1.5,
            borderRadius: 3,
            background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
            border: '1px solid rgba(255,255,255,0.16)',
            backdropFilter: 'blur(14px)',
            animation: 'pm-fade-up 0.8s 0.7s ease both, pm-float 6s 1.5s ease-in-out infinite',
          }}
        >
          <Box sx={{ width: 40, height: 40, borderRadius: 2, display: 'grid', placeItems: 'center', background: brandGradient }}>
            <ShowChartRoundedIcon />
          </Box>
          <Box>
            <Typography variant="caption" sx={{ opacity: 0.75, display: 'block' }}>
              Processus capables
            </Typography>
            <Typography sx={{ fontWeight: 800 }}>
              92 % <Box component="span" sx={{ color: '#86efac', fontSize: '0.78rem', fontWeight: 600 }}>+4 pts cette semaine</Box>
            </Typography>
          </Box>
        </Box>
      </Box>

      {/* Panneau formulaire */}
      <Box
        sx={(theme) => ({
          flex: 1,
          position: 'relative',
          display: 'flex',
          flexDirection: 'column',
          backgroundImage:
            'radial-gradient(ellipse 60% 50% at 80% 0%, hsla(210, 100%, 92%, 0.7), transparent), radial-gradient(ellipse 50% 40% at 0% 100%, hsla(190, 100%, 92%, 0.6), transparent)',
          ...theme.applyStyles('dark', {
            backgroundImage:
              'radial-gradient(ellipse 60% 50% at 80% 0%, hsla(210, 100%, 16%, 0.6), transparent), radial-gradient(ellipse 50% 40% at 0% 100%, hsla(190, 100%, 14%, 0.4), transparent)',
          }),
        })}
      >
        <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ p: { xs: 2, sm: 3 } }}>
          <Box sx={{ display: { xs: 'block', md: 'none' } }}>
            <BrandLogo size="small" onClick={() => navigate('/')} />
          </Box>
          <Button
            startIcon={<ArrowBackRoundedIcon />}
            onClick={() => navigate('/')}
            sx={{ display: { xs: 'none', md: 'inline-flex' }, color: 'text.secondary', textTransform: 'none', fontWeight: 600 }}
          >
            Retour à l’accueil
          </Button>
          <ColorModeIconDropdown />
        </Stack>
        <Box
          sx={{
            flex: 1,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            px: 2,
            pb: 4,
            animation: 'pm-fade-up 0.7s 0.1s ease both',
          }}
        >
          {children}
        </Box>
      </Box>
    </Box>
  );
}
