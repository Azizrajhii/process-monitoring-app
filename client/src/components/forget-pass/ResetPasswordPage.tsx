import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import Alert from '@mui/material/Alert';
import Stack from '@mui/material/Stack';
import Link from '@mui/material/Link';
import { Link as RouterLink, useNavigate, useParams } from 'react-router-dom';
import { api } from '../../api/http';
import AuthShell from '../auth/AuthShell';

export default function ResetPasswordPage() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = React.useState('');
  const [confirmPassword, setConfirmPassword] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [message, setMessage] = React.useState('');
  const [error, setError] = React.useState('');

  const onSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setMessage('');

    if (!token) {
      setError('Token manquant.');
      return;
    }

    if (!password || password.length < 6) {
      setError('Le mot de passe doit contenir au moins 6 caracteres.');
      return;
    }

    if (password !== confirmPassword) {
      setError('Les mots de passe ne correspondent pas.');
      return;
    }

    setLoading(true);
    try {
      const response = await api.post(`/auth/reset-password/${token}`, { password });
      const jwt = response.data?.token as string | undefined;
      if (jwt) {
        localStorage.setItem('token', jwt);
      }
      setMessage('Mot de passe reinitialise avec succes.');
      setTimeout(() => navigate('/signin'), 1000);
    } catch (err: any) {
      setError(err?.response?.data?.message || 'Erreur lors de la reinitialisation.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell headline="Choisissez un nouveau mot de passe sécurisé.">
      <Container
        maxWidth="sm"
        sx={(theme) => ({
          p: { xs: 3, sm: 4.5 },
          borderRadius: '24px',
          border: '1px solid',
          borderColor: 'divider',
          backdropFilter: 'blur(16px)',
          backgroundColor: 'rgba(255, 255, 255, 0.82)',
          boxShadow: '0 30px 80px -30px rgba(15, 23, 42, 0.25)',
          maxWidth: { sm: 480 },
          ...theme.applyStyles('dark', { backgroundColor: 'rgba(15, 23, 42, 0.7)' }),
        })}
      >
        <Stack spacing={2}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, letterSpacing: '-0.03em' }}>
            Nouveau mot de passe
          </Typography>
          <Typography color="text.secondary">
            Saisissez votre nouveau mot de passe.
          </Typography>

          <Box component="form" onSubmit={onSubmit} sx={{ display: 'grid', gap: 2 }}>
            <TextField
              required
              type="password"
              label="Nouveau mot de passe"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <TextField
              required
              type="password"
              label="Confirmer le mot de passe"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />

            {error && <Alert severity="error">{error}</Alert>}
            {message && <Alert severity="success">{message}</Alert>}

            <Button type="submit" variant="contained" disabled={loading} sx={{
              py: 1.2,
              borderRadius: 99,
              fontWeight: 700,
              color: '#fff',
              border: 0,
              background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
              '&:hover': { background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)', filter: 'brightness(1.08)' },
            }}>
              {loading ? 'Mise a jour...' : 'Réinitialiser'}
            </Button>
          </Box>

          <Link component={RouterLink} to="/signin" variant="body2">
            ← Retour à la connexion
          </Link>
        </Stack>
      </Container>
    </AuthShell>
  );
}
