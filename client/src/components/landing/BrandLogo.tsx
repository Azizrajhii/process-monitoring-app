import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';

export const APP_NAME = 'ProcessIQ';

export const brandGradient = 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)';

type BrandLogoProps = {
  onClick?: () => void;
  light?: boolean;
  size?: 'small' | 'medium';
};

export default function BrandLogo({ onClick, light = false, size = 'medium' }: BrandLogoProps) {
  const mark = size === 'small' ? 28 : 34;

  return (
    <Box
      component={onClick ? 'button' : 'div'}
      type={onClick ? 'button' : undefined}
      onClick={onClick}
      aria-label={APP_NAME}
      sx={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 1.2,
        p: 0,
        border: 0,
        background: 'none',
        cursor: onClick ? 'pointer' : 'default',
        color: light ? '#fff' : 'text.primary',
        '&:hover .pm-logo-mark': { transform: 'rotate(-8deg) scale(1.06)' },
      }}
    >
      <Box
        className="pm-logo-mark"
        sx={{
          width: mark,
          height: mark,
          borderRadius: '10px',
          display: 'grid',
          placeItems: 'center',
          background: brandGradient,
          boxShadow: '0 6px 18px -6px rgba(59, 130, 246, 0.7)',
          transition: 'transform 0.35s cubic-bezier(0.22, 1, 0.36, 1)',
          flexShrink: 0,
        }}
      >
        <svg width={mark * 0.62} height={mark * 0.62} viewBox="0 0 24 24" fill="none" aria-hidden>
          <path
            d="M2 13h3.5l2-6 3.5 10 2.5-7 1.5 3H22"
            stroke="#fff"
            strokeWidth={2.4}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </Box>
      <Typography
        component="span"
        sx={{
          fontFamily: '"Plus Jakarta Sans", Inter, sans-serif',
          fontWeight: 800,
          fontSize: size === 'small' ? '1.05rem' : '1.2rem',
          letterSpacing: '-0.02em',
          color: 'inherit',
        }}
      >
        Process
        <Box component="span" sx={{ background: brandGradient, WebkitBackgroundClip: 'text', backgroundClip: 'text', color: 'transparent' }}>
          IQ
        </Box>
      </Typography>
    </Box>
  );
}
