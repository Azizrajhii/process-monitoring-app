import * as React from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import WarningAmberRoundedIcon from '@mui/icons-material/WarningAmberRounded';
import TrendingUpRoundedIcon from '@mui/icons-material/TrendingUpRounded';
import { brandGradient } from './BrandLogo';

const glass = {
  background: 'linear-gradient(160deg, rgba(255,255,255,0.14), rgba(255,255,255,0.04))',
  border: '1px solid rgba(255,255,255,0.16)',
  backdropFilter: 'blur(18px)',
  WebkitBackdropFilter: 'blur(18px)',
  boxShadow: '0 30px 80px -20px rgba(0, 0, 0, 0.6)',
  color: '#fff',
};

// Mesures (axe Y en pixels SVG) : USL = 28, moyenne = 90, LSL = 152
const samples = [92, 84, 96, 88, 79, 94, 86, 98, 90, 82, 95, 87, 76, 91, 99, 85, 70, 58, 46, 22, 64, 88];
const width = 420;
const height = 180;
const step = width / (samples.length - 1);
const points = samples.map((y, index) => [index * step, y] as const);
const linePath = points.map(([x, y], index) => `${index === 0 ? 'M' : 'L'}${x.toFixed(1)},${y}`).join(' ');
const areaPath = `${linePath} L${width},${height} L0,${height} Z`;
const outlierIndex = samples.indexOf(22);

const bars = [42, 58, 50, 72, 64, 86, 78];

function LiveValue() {
  const [value, setValue] = React.useState(50.012);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setValue(50 + (Math.random() - 0.45) * 0.05);
    }, 1800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <Typography
      key={value}
      sx={{ fontWeight: 800, fontSize: '1.15rem', animation: 'pm-fade-up 0.5s ease both', fontVariantNumeric: 'tabular-nums' }}
    >
      {value.toFixed(3)} mm
    </Typography>
  );
}

export default function HeroMockup() {
  return (
    <Box sx={{ position: 'relative', width: '100%', maxWidth: 560, mx: 'auto', perspective: '1600px' }}>
      <Box
        sx={{
          ...glass,
          borderRadius: 5,
          p: { xs: 2, sm: 2.5 },
          transform: { md: 'rotateY(-8deg) rotateX(4deg)' },
          transition: 'transform 0.8s cubic-bezier(0.22, 1, 0.36, 1)',
          '&:hover': { transform: 'rotateY(0deg) rotateX(0deg)' },
        }}
      >
        {/* Barre de fenetre */}
        <Stack direction="row" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
          <Stack direction="row" spacing={0.8}>
            {['#ff5f57', '#febc2e', '#28c840'].map((color) => (
              <Box key={color} sx={{ width: 10, height: 10, borderRadius: '50%', bgcolor: color }} />
            ))}
          </Stack>
          <Typography variant="caption" sx={{ opacity: 0.75, letterSpacing: 0.4 }}>
            Ligne 3 · Diamètre piston
          </Typography>
          <Stack direction="row" alignItems="center" spacing={0.8}>
            <Box sx={{ position: 'relative', width: 8, height: 8 }}>
              <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: '#22c55e', animation: 'pm-ping 1.6s cubic-bezier(0,0,0.2,1) infinite' }} />
              <Box sx={{ position: 'absolute', inset: 0, borderRadius: '50%', bgcolor: '#22c55e' }} />
            </Box>
            <Typography variant="caption" sx={{ fontWeight: 700, color: '#86efac' }}>
              LIVE
            </Typography>
          </Stack>
        </Stack>

        {/* Statistiques */}
        <Stack direction="row" spacing={1.2} sx={{ mb: 2 }}>
          {[
            { label: 'Cpk', value: '1,67', color: '#4ade80' },
            { label: 'Cp', value: '1,82', color: '#67e8f9' },
          ].map((stat) => (
            <Box key={stat.label} sx={{ flex: 1, p: 1.4, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
              <Typography variant="caption" sx={{ opacity: 0.7 }}>
                {stat.label}
              </Typography>
              <Typography sx={{ fontWeight: 800, fontSize: '1.15rem', color: stat.color }}>{stat.value}</Typography>
            </Box>
          ))}
          <Box sx={{ flex: 1.4, p: 1.4, borderRadius: 3, bgcolor: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <Typography variant="caption" sx={{ opacity: 0.7 }}>
              Dernière mesure
            </Typography>
            <LiveValue />
          </Box>
        </Stack>

        {/* Carte de controle */}
        <Box sx={{ borderRadius: 3, bgcolor: 'rgba(3, 7, 18, 0.45)', border: '1px solid rgba(255,255,255,0.08)', p: 1.5 }}>
          <Stack direction="row" justifyContent="space-between" sx={{ mb: 1 }}>
            <Typography variant="caption" sx={{ fontWeight: 700 }}>
              Carte de contrôle X̄
            </Typography>
            <Typography variant="caption" sx={{ opacity: 0.6 }}>
              24 dernières heures
            </Typography>
          </Stack>
          <Box component="svg" viewBox={`0 0 ${width} ${height}`} sx={{ width: '100%', height: 'auto', display: 'block', overflow: 'visible' }}>
            <defs>
              <linearGradient id="pm-line" x1="0" x2="1" y1="0" y2="0">
                <stop offset="0" stopColor="#60a5fa" />
                <stop offset="1" stopColor="#22d3ee" />
              </linearGradient>
              <linearGradient id="pm-area" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0" stopColor="#38bdf8" stopOpacity="0.35" />
                <stop offset="1" stopColor="#38bdf8" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[
              { y: 28, label: 'USL', color: '#f87171' },
              { y: 90, label: 'X̄', color: 'rgba(255,255,255,0.45)' },
              { y: 152, label: 'LSL', color: '#f87171' },
            ].map((line) => (
              <g key={line.label}>
                <line x1="0" x2={width} y1={line.y} y2={line.y} stroke={line.color} strokeDasharray="5 6" strokeWidth="1.2" />
                <text x={width - 2} y={line.y - 5} textAnchor="end" fontSize="10" fill={line.color} fontWeight={700}>
                  {line.label}
                </text>
              </g>
            ))}
            <path d={areaPath} fill="url(#pm-area)" style={{ animation: 'pm-fade-up 1.2s 1.4s ease both' }} />
            <path
              d={linePath}
              fill="none"
              stroke="url(#pm-line)"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              pathLength={1}
              strokeDasharray="1"
              strokeDashoffset="1"
              style={{ animation: 'pm-draw 2.6s 0.4s cubic-bezier(0.65, 0, 0.35, 1) forwards' }}
            />
            {points.map(([x, y], index) => (
              <circle
                key={index}
                cx={x}
                cy={y}
                r={index === outlierIndex ? 4.5 : 2.6}
                fill={index === outlierIndex ? '#f87171' : '#e0f2fe'}
                style={{ animation: `pm-fade-up 0.4s ${0.4 + (index / samples.length) * 2.6}s ease both` }}
              />
            ))}
            <circle cx={points[outlierIndex][0]} cy={points[outlierIndex][1]} r="4.5" fill="none" stroke="#f87171" strokeWidth="2">
              <animate attributeName="r" values="4.5;14;4.5" dur="2s" begin="3s" repeatCount="indefinite" />
              <animate attributeName="opacity" values="1;0;1" dur="2s" begin="3s" repeatCount="indefinite" />
            </circle>
          </Box>
        </Box>

        {/* Mini histogramme */}
        <Stack direction="row" alignItems="flex-end" spacing={1} sx={{ mt: 2, height: 54 }}>
          {bars.map((bar, index) => (
            <Box
              key={index}
              sx={{
                flex: 1,
                height: `${bar}%`,
                borderRadius: '6px 6px 2px 2px',
                background: index === bars.length - 2 ? brandGradient : 'rgba(255,255,255,0.18)',
                transformOrigin: 'bottom',
                animation: `pm-grow-y 0.9s ${1 + index * 0.08}s cubic-bezier(0.22, 1, 0.36, 1) both`,
              }}
            />
          ))}
        </Stack>
      </Box>

      {/* Carte flottante : alerte */}
      <Box
        sx={{
          ...glass,
          display: { xs: 'none', sm: 'flex' },
          position: 'absolute',
          top: { sm: -24, md: 40 },
          left: { sm: -12, md: -56 },
          alignItems: 'center',
          gap: 1.2,
          px: 1.8,
          py: 1.2,
          borderRadius: 3,
          background: 'linear-gradient(160deg, rgba(127, 29, 29, 0.75), rgba(69, 10, 10, 0.6))',
          animation: 'pm-fade-up 0.8s 3.2s ease both, pm-float 6s 4s ease-in-out infinite',
        }}
      >
        <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'grid', placeItems: 'center', bgcolor: 'rgba(248,113,113,0.25)' }}>
          <WarningAmberRoundedIcon sx={{ color: '#fca5a5', fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="caption" sx={{ display: 'block', fontWeight: 800, lineHeight: 1.3 }}>
            Dérive détectée
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.75 }}>
            Point hors limite USL · il y a 2 s
          </Typography>
        </Box>
      </Box>

      {/* Carte flottante : tendance */}
      <Box
        sx={{
          ...glass,
          display: { xs: 'none', sm: 'flex' },
          position: 'absolute',
          bottom: { sm: -28, md: -32 },
          right: { sm: -8, md: -36 },
          alignItems: 'center',
          gap: 1.2,
          px: 1.8,
          py: 1.2,
          borderRadius: 3,
          animation: 'pm-fade-up 0.8s 2.4s ease both, pm-float 7s 3s ease-in-out infinite reverse',
        }}
      >
        <Box sx={{ width: 34, height: 34, borderRadius: 2, display: 'grid', placeItems: 'center', background: brandGradient }}>
          <TrendingUpRoundedIcon sx={{ fontSize: 20 }} />
        </Box>
        <Box>
          <Typography variant="caption" sx={{ display: 'block', opacity: 0.75, lineHeight: 1.3 }}>
            Capabilité ce mois
          </Typography>
          <Typography sx={{ fontWeight: 800, fontSize: '0.95rem' }}>
            +12 % <Box component="span" sx={{ color: '#86efac', fontSize: '0.75rem', fontWeight: 600 }}>vs M-1</Box>
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
