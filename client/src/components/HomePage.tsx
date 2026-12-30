import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { SxProps, Theme } from '@mui/material/styles';
import ArrowForwardRoundedIcon from '@mui/icons-material/ArrowForwardRounded';
import AutoGraphRoundedIcon from '@mui/icons-material/AutoGraphRounded';
import CheckCircleRoundedIcon from '@mui/icons-material/CheckCircleRounded';
import ExpandMoreRoundedIcon from '@mui/icons-material/ExpandMoreRounded';
import FactCheckRoundedIcon from '@mui/icons-material/FactCheckRounded';
import HistoryEduRoundedIcon from '@mui/icons-material/HistoryEduRounded';
import InsightsRoundedIcon from '@mui/icons-material/InsightsRounded';
import NotificationsActiveRoundedIcon from '@mui/icons-material/NotificationsActiveRounded';
import PsychologyRoundedIcon from '@mui/icons-material/PsychologyRounded';
import QueryStatsRoundedIcon from '@mui/icons-material/QueryStatsRounded';
import SensorsRoundedIcon from '@mui/icons-material/SensorsRounded';
import PrecisionManufacturingRoundedIcon from '@mui/icons-material/PrecisionManufacturingRounded';
import FlightTakeoffRoundedIcon from '@mui/icons-material/FlightTakeoffRounded';
import LocalPharmacyRoundedIcon from '@mui/icons-material/LocalPharmacyRounded';
import MemoryRoundedIcon from '@mui/icons-material/MemoryRounded';
import RestaurantRoundedIcon from '@mui/icons-material/RestaurantRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import DirectionsCarRoundedIcon from '@mui/icons-material/DirectionsCarRounded';
import ScienceRoundedIcon from '@mui/icons-material/ScienceRounded';
import KeyboardArrowDownRoundedIcon from '@mui/icons-material/KeyboardArrowDownRounded';
import { useNavigate } from 'react-router-dom';
import Reveal from './landing/Reveal';
import CountUp from './landing/CountUp';
import HeroMockup from './landing/HeroMockup';
import { brandGradient } from './landing/BrandLogo';

const displayFont = '"Plus Jakarta Sans", Inter, sans-serif';

const gradientText = {
  background: 'linear-gradient(90deg, #60a5fa, #22d3ee, #a78bfa, #60a5fa)',
  backgroundSize: '300% 100%',
  WebkitBackgroundClip: 'text',
  backgroundClip: 'text',
  color: 'transparent',
  animation: 'pm-gradient-pan 8s ease infinite',
};

const kpiItems = [
  { end: 98, suffix: ' %', label: 'Conformité des contrôles' },
  { end: 24, suffix: ' h', label: 'Délai moyen de traitement des alertes' },
  { end: 3, suffix: 'x', label: 'Visibilité opérationnelle accélérée' },
  { end: 99.9, decimals: 1, suffix: ' %', label: 'Disponibilité de la plateforme' },
];

const industries = [
  { label: 'Automobile', icon: <DirectionsCarRoundedIcon /> },
  { label: 'Aéronautique', icon: <FlightTakeoffRoundedIcon /> },
  { label: 'Agroalimentaire', icon: <RestaurantRoundedIcon /> },
  { label: 'Pharmaceutique', icon: <LocalPharmacyRoundedIcon /> },
  { label: 'Électronique', icon: <MemoryRoundedIcon /> },
  { label: 'Industrie 4.0', icon: <PrecisionManufacturingRoundedIcon /> },
  { label: 'Énergie', icon: <BoltRoundedIcon /> },
  { label: 'Chimie', icon: <ScienceRoundedIcon /> },
];

const smallFeatures = [
  {
    icon: <NotificationsActiveRoundedIcon />,
    title: 'Alertes intelligentes',
    description: 'Cpk bas, limites dépassées, tendances anormales : chaque écart est notifié en temps réel.',
    color: '#f97316',
  },
  {
    icon: <PsychologyRoundedIcon />,
    title: 'Prédiction ML',
    description: 'Un modèle anticipe la prochaine mesure pour agir avant que la dérive ne devienne un défaut.',
    color: '#a855f7',
  },
  {
    icon: <HistoryEduRoundedIcon />,
    title: 'Audit trail complet',
    description: 'Qui a fait quoi, quand : chaque action est tracée pour des audits sereins.',
    color: '#10b981',
  },
];

const roles = [
  {
    title: 'Opérateur',
    image: '/images/engineer-lab.jpg',
    tag: 'Terrain',
    description: 'Saisit les mesures, suit ses processus et réagit immédiatement aux anomalies.',
    points: ['Saisie rapide des mesures', 'Alertes de ses processus', 'Historique de ses actions'],
  },
  {
    title: 'Qualité',
    image: '/images/quality-blueprint.jpg',
    tag: 'Conformité',
    description: 'Valide les mesures, surveille la capabilité et produit des rapports détaillés.',
    points: ['Validation des mesures', 'Cartes SPC & Cp / Cpk', 'Export CSV et PDF'],
  },
  {
    title: 'Manager',
    image: '/images/team-meeting.jpg',
    tag: 'Pilotage',
    description: 'Supervise processus, équipes et statistiques pour décider avec les bons chiffres.',
    points: ['Top des processus à risque', 'Gestion des utilisateurs', 'Statistiques globales'],
  },
];

const workflowSteps = [
  {
    step: '01',
    title: 'Collecter',
    description: 'Les mesures et événements terrain sont capturés dans une vue unifiée.',
    icon: <SensorsRoundedIcon />,
  },
  {
    step: '02',
    title: 'Analyser',
    description: 'Tendances, écarts et capabilité sont calculés et visualisés automatiquement.',
    icon: <QueryStatsRoundedIcon />,
  },
  {
    step: '03',
    title: 'Améliorer',
    description: 'Les actions correctives sont assignées, suivies et leur efficacité mesurée.',
    icon: <FactCheckRoundedIcon />,
  },
];

const faqs = [
  {
    question: 'Qu’est-ce que la capabilité Cp / Cpk ?',
    answer:
      'Ce sont des indicateurs statistiques qui mesurent si un processus produit de façon régulière à l’intérieur des tolérances (LSL / USL). La plateforme les calcule automatiquement à chaque nouvelle mesure.',
  },
  {
    question: 'Quels profils peuvent utiliser la plateforme ?',
    answer:
      'Trois rôles sont proposés : Opérateur, Qualité et Manager. Chacun dispose de son propre tableau de bord et de pages adaptées à ses responsabilités.',
  },
  {
    question: 'Comment sont gérées les alertes ?',
    answer:
      'Dès qu’une mesure sort des limites ou qu’une tendance anormale est détectée, une alerte est créée et diffusée en temps réel aux personnes concernées, qui peuvent ouvrir une action corrective.',
  },
  {
    question: 'Puis-je exporter mes rapports ?',
    answer:
      'Oui. Les rapports qualité (statistiques, cartes de contrôle, historique Cp / Cpk) peuvent être exportés en CSV ou en PDF pour vos audits et revues de direction.',
  },
];

function SectionHeader({ eyebrow, title, subtitle }: { eyebrow: string; title: React.ReactNode; subtitle?: string }) {
  return (
    <Reveal sx={{ textAlign: 'center', maxWidth: 760, mx: 'auto', mb: { xs: 5, md: 7 } }}>
      <Typography
        variant="overline"
        sx={{
          display: 'inline-block',
          px: 1.6,
          py: 0.4,
          mb: 2,
          borderRadius: 99,
          fontWeight: 800,
          letterSpacing: 1.6,
          color: 'primary.main',
          border: '1px solid',
          borderColor: 'divider',
          bgcolor: 'background.paper',
        }}
      >
        {eyebrow}
      </Typography>
      <Typography
        component="h2"
        sx={{
          fontFamily: displayFont,
          fontWeight: 800,
          fontSize: { xs: '1.9rem', md: '2.6rem' },
          lineHeight: 1.15,
          letterSpacing: '-0.03em',
        }}
      >
        {title}
      </Typography>
      {subtitle && (
        <Typography sx={{ mt: 2, color: 'text.secondary', fontSize: { xs: '1rem', md: '1.1rem' }, lineHeight: 1.7 }}>
          {subtitle}
        </Typography>
      )}
    </Reveal>
  );
}

const cardBase: SxProps<Theme> = (theme) => ({
  position: 'relative',
  height: '100%',
  borderRadius: 5,
  overflow: 'hidden',
  border: '1px solid',
  borderColor: 'divider',
  bgcolor: 'background.paper',
  transition: 'transform 0.5s cubic-bezier(0.22, 1, 0.36, 1), box-shadow 0.5s, border-color 0.5s',
  '&:hover': {
    transform: 'translateY(-6px)',
    borderColor: 'primary.main',
    boxShadow: '0 24px 60px -24px rgba(59, 130, 246, 0.45)',
  },
  ...theme.applyStyles('dark', {
    bgcolor: 'rgba(15, 23, 42, 0.6)',
  }),
});

function GradientButton({ children, onClick }: { children: React.ReactNode; onClick: () => void }) {
  return (
    <Button
      size="large"
      onClick={onClick}
      endIcon={<ArrowForwardRoundedIcon className="pm-arrow" />}
      sx={{
        position: 'relative',
        overflow: 'hidden',
        px: 3.2,
        py: 1.5,
        borderRadius: 99,
        color: '#fff',
        fontWeight: 700,
        fontSize: '1rem',
        textTransform: 'none',
        background: brandGradient,
        border: 0,
        boxShadow: '0 14px 36px -12px rgba(59, 130, 246, 0.8)',
        transition: 'transform 0.3s, box-shadow 0.3s',
        '& .pm-arrow': { transition: 'transform 0.3s' },
        '&::after': {
          content: '""',
          position: 'absolute',
          top: 0,
          bottom: 0,
          width: '40%',
          background: 'linear-gradient(90deg, transparent, rgba(255,255,255,0.45), transparent)',
          animation: 'pm-shine 3.5s 1.5s ease-in-out infinite',
        },
        '&:hover': {
          transform: 'translateY(-2px)',
          boxShadow: '0 20px 44px -12px rgba(59, 130, 246, 0.95)',
          background: brandGradient,
          '& .pm-arrow': { transform: 'translateX(4px)' },
        },
      }}
    >
      {children}
    </Button>
  );
}

const glassButton = {
  px: 3,
  py: 1.5,
  borderRadius: 99,
  color: '#fff',
  fontWeight: 600,
  fontSize: '1rem',
  textTransform: 'none',
  border: '1px solid rgba(255,255,255,0.28)',
  background: 'rgba(255,255,255,0.08)',
  backdropFilter: 'blur(10px)',
  '&:hover': { background: 'rgba(255,255,255,0.16)', borderColor: 'rgba(255,255,255,0.5)' },
};

function Hero() {
  const navigate = useNavigate();
  const heroRef = React.useRef<HTMLDivElement>(null);

  // Effet de lumiere qui suit la souris
  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const node = heroRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    node.style.setProperty('--pm-x', `${event.clientX - rect.left}px`);
    node.style.setProperty('--pm-y', `${event.clientY - rect.top}px`);
  };

  return (
    <Box
      ref={heroRef}
      onMouseMove={handleMouseMove}
      sx={{
        position: 'relative',
        minHeight: { md: '100vh' },
        display: 'flex',
        alignItems: 'center',
        overflow: 'hidden',
        color: '#fff',
        bgcolor: '#060c1e',
        pt: { xs: 14, md: 12 },
        pb: { xs: 10, md: 10 },
      }}
    >
      {/* Photo de fond animee */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage: 'url(/images/factory-robots.jpg)',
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
          background:
            'linear-gradient(105deg, rgba(6,12,30,0.97) 0%, rgba(6,12,30,0.9) 42%, rgba(6,12,30,0.62) 100%), linear-gradient(0deg, rgba(6,12,30,1) 0%, transparent 30%)',
        }}
      />
      {/* Grille */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 60% at 50% 40%, #000 30%, transparent 75%)',
        }}
      />
      {/* Blobs lumineux */}
      {[
        { color: 'rgba(59,130,246,0.55)', size: 520, top: '-12%', left: '-8%', delay: '0s' },
        { color: 'rgba(6,182,212,0.4)', size: 420, top: '45%', left: '55%', delay: '-6s' },
        { color: 'rgba(139,92,246,0.35)', size: 360, top: '5%', left: '70%', delay: '-12s' },
      ].map((blob) => (
        <Box
          key={blob.left}
          aria-hidden
          sx={{
            position: 'absolute',
            top: blob.top,
            left: blob.left,
            width: blob.size,
            height: blob.size,
            borderRadius: '50%',
            background: `radial-gradient(circle, ${blob.color}, transparent 65%)`,
            filter: 'blur(40px)',
            animation: `pm-blob 18s ${blob.delay} ease-in-out infinite`,
            pointerEvents: 'none',
          }}
        />
      ))}
      {/* Lumiere suivant le curseur */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background: 'radial-gradient(500px circle at var(--pm-x, 30%) var(--pm-y, 30%), rgba(96,165,250,0.14), transparent 60%)',
          pointerEvents: 'none',
        }}
      />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Grid container spacing={{ xs: 8, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Stack spacing={3.5} sx={{ alignItems: { xs: 'center', md: 'flex-start' }, textAlign: { xs: 'center', md: 'left' } }}>
              <Box
                sx={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 1,
                  pl: 0.6,
                  pr: 1.6,
                  py: 0.6,
                  borderRadius: 99,
                  border: '1px solid rgba(255,255,255,0.18)',
                  background: 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(8px)',
                  animation: 'pm-fade-up 0.8s ease both',
                }}
              >
                <Box component="span" sx={{ px: 1.1, py: 0.2, borderRadius: 99, fontSize: '0.72rem', fontWeight: 800, background: brandGradient }}>
                  NOUVEAU
                </Box>
                <Typography variant="body2" sx={{ fontWeight: 600, opacity: 0.9 }}>
                  Prédiction ML des dérives process
                </Typography>
              </Box>

              <Typography
                component="h1"
                sx={{
                  fontFamily: displayFont,
                  fontWeight: 800,
                  fontSize: { xs: '2.4rem', sm: '3.2rem', md: '3.9rem' },
                  lineHeight: 1.04,
                  letterSpacing: '-0.035em',
                  animation: 'pm-fade-up 0.9s 0.1s ease both',
                }}
              >
                Maîtrisez vos processus.
                <br />
                <Box component="span" sx={gradientText}>
                  Anticipez chaque dérive.
                </Box>
              </Typography>

              <Typography
                sx={{
                  maxWidth: 520,
                  fontSize: { xs: '1.05rem', md: '1.15rem' },
                  lineHeight: 1.7,
                  color: 'rgba(226, 232, 240, 0.85)',
                  animation: 'pm-fade-up 0.9s 0.2s ease both',
                }}
              >
                Mesures, capabilité Cp / Cpk, alertes en temps réel et actions correctives réunies dans une seule
                plateforme pensée pour les équipes terrain, qualité et management.
              </Typography>

              <Stack
                direction={{ xs: 'column', sm: 'row' }}
                spacing={1.5}
                sx={{ animation: 'pm-fade-up 0.9s 0.3s ease both', width: { xs: '100%', sm: 'auto' } }}
              >
                <GradientButton onClick={() => navigate('/signup')}>Commencer maintenant</GradientButton>
                <Button size="large" onClick={() => navigate('/signin')} sx={glassButton}>
                  Accéder à mon espace
                </Button>
              </Stack>

              <Stack
                direction="row"
                flexWrap="wrap"
                useFlexGap
                spacing={2.5}
                sx={{ justifyContent: { xs: 'center', md: 'flex-start' }, animation: 'pm-fade-up 0.9s 0.4s ease both' }}
              >
                {['Cp / Cpk en temps réel', 'Alertes instantanées', 'Traçabilité complète'].map((item) => (
                  <Stack key={item} direction="row" spacing={0.8} alignItems="center">
                    <CheckCircleRoundedIcon sx={{ fontSize: 18, color: '#4ade80' }} />
                    <Typography variant="body2" sx={{ color: 'rgba(226,232,240,0.85)', fontWeight: 500 }}>
                      {item}
                    </Typography>
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }} sx={{ animation: 'pm-fade-up 1.1s 0.35s ease both' }}>
            <HeroMockup />
          </Grid>
        </Grid>
      </Container>

      <Box
        component="a"
        href="#industries"
        aria-label="Défiler vers le bas"
        sx={{
          display: { xs: 'none', md: 'grid' },
          placeItems: 'center',
          position: 'absolute',
          bottom: 24,
          left: '50%',
          ml: '-18px',
          width: 36,
          height: 36,
          borderRadius: '50%',
          color: 'rgba(255,255,255,0.75)',
          border: '1px solid rgba(255,255,255,0.25)',
          zIndex: 1,
        }}
      >
        <KeyboardArrowDownRoundedIcon sx={{ animation: 'pm-scroll-hint 1.8s ease-in-out infinite' }} />
      </Box>
    </Box>
  );
}

function IndustriesMarquee() {
  const loop = [...industries, ...industries];

  return (
    <Box id="industries" sx={{ py: 4, borderBottom: '1px solid', borderColor: 'divider', overflow: 'hidden' }}>
      <Typography variant="body2" sx={{ textAlign: 'center', color: 'text.secondary', mb: 2.5, fontWeight: 600 }}>
        Conçu pour tous les secteurs où la qualité ne se négocie pas
      </Typography>
      <Box
        sx={{
          maskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
          WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)',
        }}
      >
        <Stack
          direction="row"
          sx={{ width: 'max-content', animation: 'pm-marquee 32s linear infinite', '&:hover': { animationPlayState: 'paused' } }}
        >
          {loop.map((item, index) => (
            <Stack
              key={`${item.label}-${index}`}
              direction="row"
              spacing={1.2}
              alignItems="center"
              sx={{
                px: 4,
                color: 'text.secondary',
                transition: 'color 0.3s',
                '&:hover': { color: 'primary.main' },
                '& svg': { fontSize: 26 },
              }}
            >
              {item.icon}
              <Typography sx={{ fontFamily: displayFont, fontWeight: 700, fontSize: '1.1rem', whiteSpace: 'nowrap' }}>
                {item.label}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
    </Box>
  );
}

function KpiBand() {
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 10 } }}>
      <Grid container spacing={2}>
        {kpiItems.map((item, index) => (
          <Grid size={{ xs: 6, md: 3 }} key={item.label}>
            <Reveal delay={index * 100} sx={{ height: '100%' }}>
              <Box sx={[cardBase, { p: { xs: 2.5, md: 3.5 }, textAlign: 'center' }] as SxProps<Theme>}>
                <Typography
                  sx={{
                    fontFamily: displayFont,
                    fontWeight: 800,
                    fontSize: { xs: '2rem', md: '2.8rem' },
                    letterSpacing: '-0.03em',
                    background: brandGradient,
                    WebkitBackgroundClip: 'text',
                    backgroundClip: 'text',
                    color: 'transparent',
                  }}
                >
                  <CountUp end={item.end} decimals={item.decimals} suffix={item.suffix} />
                </Typography>
                <Typography variant="body2" sx={{ color: 'text.secondary', mt: 0.5 }}>
                  {item.label}
                </Typography>
              </Box>
            </Reveal>
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}

function ImageZoom({ src, alt }: { src: string; alt: string }) {
  return (
    <Box
      component="img"
      src={src}
      alt={alt}
      loading="lazy"
      className="pm-zoom"
      sx={{
        position: 'absolute',
        inset: 0,
        width: '100%',
        height: '100%',
        objectFit: 'cover',
        transition: 'transform 1.2s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    />
  );
}

function Features() {
  const capabilityBars = [
    { label: 'Ligne 1', value: 1.82, color: '#22c55e' },
    { label: 'Ligne 2', value: 1.45, color: '#22c55e' },
    { label: 'Ligne 3', value: 1.12, color: '#f59e0b' },
    { label: 'Ligne 4', value: 0.86, color: '#ef4444' },
  ];

  return (
    <Box id="features" sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Fonctionnalités"
          title={
            <>
              Tout ce qu’il faut pour une{' '}
              <Box component="span" sx={gradientText}>
                qualité maîtrisée
              </Box>
            </>
          }
          subtitle="Une interface simple, des décisions fiables et une exécution plus rapide des actions correctives."
        />

        <Grid container spacing={2.5}>
          {/* Carte image principale */}
          <Grid size={{ xs: 12, md: 7 }}>
            <Reveal variant="left" sx={{ height: '100%' }}>
              <Box
                sx={[
                  cardBase,
                  { minHeight: 380, color: '#fff', '&:hover .pm-zoom': { transform: 'scale(1.08)' } },
                ] as SxProps<Theme>}
              >
                <ImageZoom src="/images/process-plant.jpg" alt="Installation industrielle de processus" />
                <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(6,12,30,0.95) 10%, rgba(6,12,30,0.35) 60%, rgba(6,12,30,0.1))' }} />
                <Stack spacing={1.5} sx={{ position: 'absolute', left: 0, right: 0, bottom: 0, p: { xs: 3, md: 4 } }}>
                  <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', background: brandGradient }}>
                    <AutoGraphRoundedIcon />
                  </Box>
                  <Typography sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: { xs: '1.4rem', md: '1.7rem' } }}>
                    Pilotage des processus en temps réel
                  </Typography>
                  <Typography sx={{ color: 'rgba(226,232,240,0.85)', maxWidth: 480 }}>
                    Structurez vos processus, définissez les tolérances et suivez chaque mesure dès qu’elle est saisie.
                  </Typography>
                  <Stack direction="row" spacing={1} flexWrap="wrap" useFlexGap>
                    {['Versions de processus', 'Limites LSL / USL', 'Temps réel'].map((tag) => (
                      <Box key={tag} sx={{ px: 1.4, py: 0.4, borderRadius: 99, fontSize: '0.8rem', fontWeight: 600, bgcolor: 'rgba(255,255,255,0.12)', border: '1px solid rgba(255,255,255,0.2)', backdropFilter: 'blur(6px)' }}>
                        {tag}
                      </Box>
                    ))}
                  </Stack>
                </Stack>
              </Box>
            </Reveal>
          </Grid>

          {/* Carte capabilite */}
          <Grid size={{ xs: 12, md: 5 }}>
            <Reveal variant="right" sx={{ height: '100%' }}>
              <Box sx={[cardBase, { p: { xs: 3, md: 4 } }] as SxProps<Theme>}>
                <Box sx={{ width: 48, height: 48, borderRadius: 3, display: 'grid', placeItems: 'center', bgcolor: 'rgba(34,197,94,0.12)', color: '#22c55e', mb: 2 }}>
                  <InsightsRoundedIcon />
                </Box>
                <Typography sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: '1.4rem', mb: 1 }}>
                  Capabilité Cp / Cpk
                </Typography>
                <Typography sx={{ color: 'text.secondary', mb: 3 }}>
                  Identifiez en un coup d’œil les processus capables… et ceux qui demandent votre attention.
                </Typography>
                <Stack spacing={1.8}>
                  {capabilityBars.map((bar, index) => (
                    <Box key={bar.label}>
                      <Stack direction="row" justifyContent="space-between" sx={{ mb: 0.6 }}>
                        <Typography variant="body2" sx={{ fontWeight: 600 }}>
                          {bar.label}
                        </Typography>
                        <Typography variant="body2" sx={{ fontWeight: 800, color: bar.color }}>
                          Cpk {bar.value.toFixed(2).replace('.', ',')}
                        </Typography>
                      </Stack>
                      <Box sx={{ height: 8, borderRadius: 99, bgcolor: 'action.hover', overflow: 'hidden' }}>
                        <Reveal
                          delay={300 + index * 150}
                          sx={{
                            height: '100%',
                            width: `${(bar.value / 2) * 100}%`,
                            borderRadius: 99,
                            bgcolor: bar.color,
                            transformOrigin: 'left',
                            '&.pm-reveal': { transform: 'scaleX(0)', opacity: 1 },
                            '&.pm-visible': { transform: 'scaleX(1)' },
                          }}
                        />
                      </Box>
                    </Box>
                  ))}
                </Stack>
              </Box>
            </Reveal>
          </Grid>

          {/* Petites cartes */}
          {smallFeatures.map((feature, index) => (
            <Grid size={{ xs: 12, sm: 4 }} key={feature.title}>
              <Reveal delay={index * 120} sx={{ height: '100%' }}>
                <Box
                  sx={[
                    cardBase,
                    {
                      p: 3.5,
                      '&:hover .pm-icon': { transform: 'scale(1.1) rotate(-6deg)' },
                    },
                  ] as SxProps<Theme>}
                >
                  <Box
                    className="pm-icon"
                    sx={{
                      width: 52,
                      height: 52,
                      borderRadius: 3,
                      display: 'grid',
                      placeItems: 'center',
                      color: feature.color,
                      bgcolor: `${feature.color}1f`,
                      mb: 2.5,
                      transition: 'transform 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
                    }}
                  >
                    {feature.icon}
                  </Box>
                  <Typography sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: '1.2rem', mb: 1 }}>
                    {feature.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{feature.description}</Typography>
                </Box>
              </Reveal>
            </Grid>
          ))}

          {/* Carte rapports large */}
          <Grid size={12}>
            <Reveal sx={{ height: '100%' }}>
              <Box sx={[cardBase, { '&:hover .pm-zoom': { transform: 'scale(1.06)' } }] as SxProps<Theme>}>
                <Grid container>
                  <Grid size={{ xs: 12, md: 6 }} sx={{ p: { xs: 3, md: 5 }, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 800, letterSpacing: 1.4 }}>
                      Rapports & statistiques
                    </Typography>
                    <Typography sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: { xs: '1.5rem', md: '1.9rem' }, lineHeight: 1.2, my: 1.5 }}>
                      Des rapports prêts pour l’audit, en un clic
                    </Typography>
                    <Typography sx={{ color: 'text.secondary', mb: 3, lineHeight: 1.7 }}>
                      Choisissez un processus et une période : moyenne, écart-type, Cp, Cpk, carte X̄ et conclusion de
                      capabilité sont générés automatiquement.
                    </Typography>
                    <Stack spacing={1.2}>
                      {['Cartes SPC avec limites LSL / USL', 'Historique de la capabilité', 'Export CSV et PDF'].map((item) => (
                        <Stack key={item} direction="row" spacing={1.2} alignItems="center">
                          <CheckCircleRoundedIcon sx={{ color: 'primary.main', fontSize: 20 }} />
                          <Typography sx={{ fontWeight: 500 }}>{item}</Typography>
                        </Stack>
                      ))}
                    </Stack>
                  </Grid>
                  <Grid size={{ xs: 12, md: 6 }} sx={{ position: 'relative', minHeight: { xs: 240, md: 380 } }}>
                    <ImageZoom src="/images/analytics-screen.jpg" alt="Tableau de bord analytique" />
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(90deg, rgba(59,130,246,0.15), transparent 40%)' }} />
                  </Grid>
                </Grid>
              </Box>
            </Reveal>
          </Grid>
        </Grid>
      </Container>
    </Box>
  );
}

function Roles() {
  const navigate = useNavigate();

  return (
    <Box
      id="roles"
      sx={(theme) => ({
        py: { xs: 10, md: 14 },
        bgcolor: 'hsl(220, 35%, 97%)',
        ...theme.applyStyles('dark', { bgcolor: 'hsl(222, 40%, 6%)' }),
      })}
    >
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Rôles"
          title="Une expérience sur mesure pour chaque équipe"
          subtitle="Chaque profil accède aux bonnes informations au bon moment pour décider vite et mieux."
        />
        <Grid container spacing={3}>
          {roles.map((role, index) => (
            <Grid size={{ xs: 12, md: 4 }} key={role.title}>
              <Reveal delay={index * 140} sx={{ height: '100%' }}>
                <Box
                  sx={[
                    cardBase,
                    { display: 'flex', flexDirection: 'column', '&:hover .pm-zoom': { transform: 'scale(1.1)' } },
                  ] as SxProps<Theme>}
                >
                  <Box sx={{ position: 'relative', height: 220, overflow: 'hidden' }}>
                    <ImageZoom src={role.image} alt={role.title} />
                    <Box sx={{ position: 'absolute', inset: 0, background: 'linear-gradient(0deg, rgba(6,12,30,0.85), transparent 60%)' }} />
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 16,
                        left: 16,
                        px: 1.4,
                        py: 0.4,
                        borderRadius: 99,
                        fontSize: '0.75rem',
                        fontWeight: 800,
                        color: '#fff',
                        background: brandGradient,
                      }}
                    >
                      {role.tag}
                    </Box>
                    <Typography
                      sx={{ position: 'absolute', left: 20, bottom: 14, color: '#fff', fontFamily: displayFont, fontWeight: 800, fontSize: '1.6rem' }}
                    >
                      {role.title}
                    </Typography>
                  </Box>
                  <Stack spacing={2} sx={{ p: 3, flexGrow: 1 }}>
                    <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{role.description}</Typography>
                    <Stack spacing={1.1} sx={{ flexGrow: 1 }}>
                      {role.points.map((point) => (
                        <Stack key={point} direction="row" spacing={1.2} alignItems="center">
                          <CheckCircleRoundedIcon sx={{ color: 'primary.main', fontSize: 19 }} />
                          <Typography variant="body2" sx={{ fontWeight: 600 }}>
                            {point}
                          </Typography>
                        </Stack>
                      ))}
                    </Stack>
                    <Button
                      onClick={() => navigate('/signup')}
                      endIcon={<ArrowForwardRoundedIcon />}
                      sx={{ alignSelf: 'flex-start', textTransform: 'none', fontWeight: 700, px: 0, '&:hover': { background: 'none', '& .MuiButton-endIcon': { transform: 'translateX(4px)' } }, '& .MuiButton-endIcon': { transition: 'transform 0.3s' } }}
                    >
                      Rejoindre en tant que {role.title.toLowerCase()}
                    </Button>
                  </Stack>
                </Box>
              </Reveal>
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}

function Method() {
  return (
    <Box id="method" sx={{ py: { xs: 10, md: 14 } }}>
      <Container maxWidth="lg">
        <SectionHeader
          eyebrow="Méthode"
          title={
            <>
              Une méthode simple en{' '}
              <Box component="span" sx={gradientText}>
                trois étapes
              </Box>
            </>
          }
          subtitle="Passez d’une gestion réactive à une amélioration continue mesurable."
        />
        <Box sx={{ position: 'relative' }}>
          {/* Ligne de liaison animee */}
          <Box sx={{ display: { xs: 'none', md: 'block' }, position: 'absolute', top: 36, left: '16%', right: '16%', height: 2, bgcolor: 'divider' }}>
            <Reveal
              sx={{
                height: '100%',
                background: brandGradient,
                transformOrigin: 'left',
                '&.pm-reveal': { transform: 'scaleX(0)', opacity: 1, transition: 'transform 1.6s cubic-bezier(0.65, 0, 0.35, 1)' },
                '&.pm-visible': { transform: 'scaleX(1)' },
              }}
            />
          </Box>
          <Grid container spacing={4}>
            {workflowSteps.map((item, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={item.step}>
                <Reveal delay={index * 250} sx={{ textAlign: 'center', px: { md: 2 } }}>
                  <Box
                    sx={{
                      position: 'relative',
                      width: 72,
                      height: 72,
                      mx: 'auto',
                      mb: 3,
                      borderRadius: '22px',
                      display: 'grid',
                      placeItems: 'center',
                      color: '#fff',
                      background: brandGradient,
                      boxShadow: '0 18px 40px -14px rgba(59,130,246,0.8)',
                      '& svg': { fontSize: 32 },
                    }}
                  >
                    {item.icon}
                    <Box
                      sx={{
                        position: 'absolute',
                        top: -10,
                        right: -14,
                        px: 0.9,
                        py: 0.2,
                        borderRadius: 99,
                        fontSize: '0.72rem',
                        fontWeight: 800,
                        bgcolor: 'background.paper',
                        color: 'primary.main',
                        border: '1px solid',
                        borderColor: 'divider',
                      }}
                    >
                      {item.step}
                    </Box>
                  </Box>
                  <Typography sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: '1.35rem', mb: 1 }}>
                    {item.title}
                  </Typography>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7, maxWidth: 300, mx: 'auto' }}>
                    {item.description}
                  </Typography>
                </Reveal>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Container>
    </Box>
  );
}

function Faq() {
  const [expanded, setExpanded] = React.useState<number | false>(0);

  return (
    <Box
      id="faq"
      sx={(theme) => ({
        py: { xs: 10, md: 12 },
        bgcolor: 'hsl(220, 35%, 97%)',
        ...theme.applyStyles('dark', { bgcolor: 'hsl(222, 40%, 6%)' }),
      })}
    >
      <Container maxWidth="md">
        <SectionHeader eyebrow="FAQ" title="Questions fréquentes" />
        <Stack spacing={1.5}>
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} delay={index * 80}>
              <Accordion
                disableGutters
                elevation={0}
                expanded={expanded === index}
                onChange={(_, isExpanded) => setExpanded(isExpanded ? index : false)}
                sx={{
                  borderRadius: '16px !important',
                  border: '1px solid',
                  borderColor: expanded === index ? 'primary.main' : 'divider',
                  bgcolor: 'background.paper',
                  transition: 'border-color 0.3s',
                  '&::before': { display: 'none' },
                }}
              >
                <AccordionSummary expandIcon={<ExpandMoreRoundedIcon />} sx={{ px: 3, py: 0.5 }}>
                  <Typography sx={{ fontWeight: 700 }}>{faq.question}</Typography>
                </AccordionSummary>
                <AccordionDetails sx={{ px: 3, pb: 2.5 }}>
                  <Typography sx={{ color: 'text.secondary', lineHeight: 1.7 }}>{faq.answer}</Typography>
                </AccordionDetails>
              </Accordion>
            </Reveal>
          ))}
        </Stack>
      </Container>
    </Box>
  );
}

function FinalCta() {
  const navigate = useNavigate();

  return (
    <Container maxWidth="lg" sx={{ py: { xs: 8, md: 12 } }}>
      <Reveal variant="zoom">
        <Box
          sx={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: 6,
            px: { xs: 3, md: 8 },
            py: { xs: 7, md: 10 },
            textAlign: 'center',
            color: '#fff',
            backgroundImage:
              'linear-gradient(120deg, rgba(6,12,30,0.94), rgba(30,58,138,0.82) 55%, rgba(8,145,178,0.75)), url(/images/welding-sparks.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: { md: 'fixed' },
          }}
        >
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              width: 420,
              height: 420,
              top: -160,
              right: -120,
              borderRadius: '50%',
              background: 'radial-gradient(circle, rgba(34,211,238,0.45), transparent 65%)',
              filter: 'blur(30px)',
              animation: 'pm-blob 16s ease-in-out infinite',
            }}
          />
          <Stack spacing={3} alignItems="center" sx={{ position: 'relative' }}>
            <Typography
              component="h2"
              sx={{ fontFamily: displayFont, fontWeight: 800, fontSize: { xs: '2rem', md: '3rem' }, lineHeight: 1.1, letterSpacing: '-0.03em', maxWidth: 760 }}
            >
              Donnez un nouveau niveau à vos opérations
            </Typography>
            <Typography sx={{ color: 'rgba(226,232,240,0.88)', maxWidth: 620, fontSize: '1.1rem', lineHeight: 1.7 }}>
              Lancez votre espace en quelques minutes et passez d’une gestion réactive à une exécution proactive.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={1.5} sx={{ width: { xs: '100%', sm: 'auto' } }}>
              <GradientButton onClick={() => navigate('/signup')}>Créer mon compte</GradientButton>
              <Button size="large" onClick={() => navigate('/signin')} sx={glassButton}>
                Se connecter
              </Button>
            </Stack>
          </Stack>
        </Box>
      </Reveal>
    </Container>
  );
}

export default function HomePage() {
  return (
    <Box id="home" sx={{ overflow: 'hidden' }}>
      <Hero />
      <IndustriesMarquee />
      <KpiBand />
      <Features />
      <Roles />
      <Method />
      <Faq />
      <FinalCta />
    </Box>
  );
}
