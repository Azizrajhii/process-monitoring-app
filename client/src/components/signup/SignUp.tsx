import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Checkbox from '@mui/material/Checkbox';
import CssBaseline from '@mui/material/CssBaseline';
import Divider from '@mui/material/Divider';
import FormControlLabel from '@mui/material/FormControlLabel';
import FormLabel from '@mui/material/FormLabel';
import FormControl from '@mui/material/FormControl';
import Link from '@mui/material/Link';
import MenuItem from '@mui/material/MenuItem';
import Select from '@mui/material/Select';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import MuiCard from '@mui/material/Card';
import { styled } from '@mui/material/styles';
import AppTheme from '../../theme/AppTheme';
import AuthShell from '../auth/AuthShell';
import { GoogleIcon } from '../CustomIcons';
import { useNavigate } from 'react-router-dom';
import { api } from '../../api/http';
import { useAuth } from '../../context/AuthContext';
import { ensureGoogleSdk } from '../../utils/oauthSdk';

const Card = styled(MuiCard)(({ theme }) => ({
  display: 'flex',
  flexDirection: 'column',
  alignSelf: 'center',
  width: '100%',
  padding: theme.spacing(3.5),
  gap: theme.spacing(1.2),
  margin: 'auto',
  borderRadius: 24,
  backdropFilter: 'blur(16px)',
  backgroundColor: 'rgba(255, 255, 255, 0.82)',
  boxShadow: '0 30px 80px -30px rgba(15, 23, 42, 0.25)',
  [theme.breakpoints.up('sm')]: {
    width: '450px',
  },
  ...theme.applyStyles('dark', {
    backgroundColor: 'rgba(15, 23, 42, 0.7)',
    boxShadow: '0 30px 80px -30px rgba(0, 0, 0, 0.7)',
  }),
}));

export default function SignUp(props: { disableCustomTheme?: boolean }) {
  const navigate = useNavigate();
  const { login, loginWithGoogle } = useAuth();
  const [role, setRole] = React.useState<'operator' | 'quality' | 'manager' | ''>('');
  const [roleError, setRoleError] = React.useState(false);
  const [roleErrorMessage, setRoleErrorMessage] = React.useState('');
  const [emailError, setEmailError] = React.useState(false);
  const [emailErrorMessage, setEmailErrorMessage] = React.useState('');
  const [passwordError, setPasswordError] = React.useState(false);
  const [passwordErrorMessage, setPasswordErrorMessage] = React.useState('');
  const [nameError, setNameError] = React.useState(false);
  const [nameErrorMessage, setNameErrorMessage] = React.useState('');
  const [serverError, setServerError] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const [oauthLoading, setOAuthLoading] = React.useState(false);

  const validateInputs = () => {
    const email = document.getElementById('email') as HTMLInputElement;
    const password = document.getElementById('password') as HTMLInputElement;
    const name = document.getElementById('name') as HTMLInputElement;

    let isValid = true;

    if (!email.value || !/\S+@\S+\.\S+/.test(email.value)) {
      setEmailError(true);
      setEmailErrorMessage('Veuillez saisir une adresse email valide.');
      isValid = false;
    } else {
      setEmailError(false);
      setEmailErrorMessage('');
    }

    if (!password.value || password.value.length < 6) {
      setPasswordError(true);
      setPasswordErrorMessage('Le mot de passe doit contenir au moins 6 caractères.');
      isValid = false;
    } else {
      setPasswordError(false);
      setPasswordErrorMessage('');
    }

    if (!name.value || name.value.length < 1) {
      setNameError(true);
      setNameErrorMessage('Le nom est obligatoire.');
      isValid = false;
    } else {
      setNameError(false);
      setNameErrorMessage('');
    }

    if (!role) {
      setRoleError(true);
      setRoleErrorMessage('Le rôle est obligatoire.');
      isValid = false;
    } else {
      setRoleError(false);
      setRoleErrorMessage('');
    }

    return isValid;
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!validateInputs()) return;

    const data = new FormData(event.currentTarget);
    setServerError('');
    setLoading(true);

    try {
      const email = String(data.get('email') || '');
      const password = String(data.get('password') || '');

      await api.post('/auth/register', {
        fullName: data.get('name'),
        email,
        password,
        role,
      });

      // Keep one auth source of truth through AuthContext
      await login(email, password);
      navigate('/');
    } catch (err: any) {
      const msg = err?.response?.data?.message || 'Erreur lors de l\'inscription.';
      setServerError(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignUp = async () => {
    try {
      setOAuthLoading(true);
      setServerError('');

      await ensureGoogleSdk();

      const google = (window as any).google;
      if (!google) {
        setServerError('Google SDK non charge. Rechargez la page.');
        return;
      }

      const googleClientId = import.meta.env.VITE_GOOGLE_CLIENT_ID;
      if (!googleClientId || googleClientId === 'YOUR_GOOGLE_CLIENT_ID') {
        setServerError('Configurez VITE_GOOGLE_CLIENT_ID dans client/.env puis redemarrez le frontend.');
        return;
      }

      const credential = await new Promise<string>((resolve, reject) => {
        let settled = false;
        google.accounts.id.initialize({
          client_id: googleClientId,
          callback: (response: any) => {
            settled = true;
            if (response?.credential) {
              resolve(response.credential);
              return;
            }
            reject(new Error('Aucun ID token Google recu.'));
          },
        });

        google.accounts.id.prompt();

        window.setTimeout(() => {
          if (!settled) {
            reject(new Error('Google Sign-In indisponible sur ce navigateur.'));
          }
        }, 10000);
      });

      await loginWithGoogle(credential, role || undefined);
      navigate('/');
    } catch (_err: any) {
      setServerError('Erreur lors de l\'inscription Google.');
    } finally {
      setOAuthLoading(false);
    }
  };

  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AuthShell
        image="/images/engineer-lab.jpg"
        headline="Rejoignez la plateforme qualité de votre usine."
      >
        <Card variant="outlined">
          <Typography
            component="h1"
            variant="h4"
            sx={{ width: '100%', fontSize: 'clamp(1.8rem, 8vw, 2.1rem)', fontWeight: 800, letterSpacing: '-0.03em' }}
          >
            Créer un compte
          </Typography>
          <Typography sx={{ color: 'text.secondary', mt: -0.5, mb: 0.5 }}>
            Quelques secondes suffisent pour démarrer.
          </Typography>
          <Box
            component="form"
            onSubmit={handleSubmit}
            sx={{ display: 'flex', flexDirection: 'column', gap: 1.2 }}
          >
            <FormControl>
              <FormLabel htmlFor="name">Nom complet</FormLabel>
              <TextField
                autoComplete="name"
                name="name"
                required
                fullWidth
                id="name"
                placeholder="Prénom Nom"
                error={nameError}
                helperText={nameErrorMessage}
                color={nameError ? 'error' : 'primary'}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="email">Email</FormLabel>
              <TextField
                required
                fullWidth
                id="email"
                placeholder="vous@entreprise.com"
                name="email"
                autoComplete="email"
                variant="outlined"
                error={emailError}
                helperText={emailErrorMessage}
                color={passwordError ? 'error' : 'primary'}
              />
            </FormControl>
            <FormControl>
              <FormLabel htmlFor="password">Mot de passe</FormLabel>
              <TextField
                required
                fullWidth
                name="password"
                placeholder="••••••"
                type="password"
                id="password"
                autoComplete="new-password"
                variant="outlined"
                error={passwordError}
                helperText={passwordErrorMessage}
                color={passwordError ? 'error' : 'primary'}
              />
            </FormControl>
            <FormControl fullWidth error={roleError}>
              <FormLabel htmlFor="role">Rôle</FormLabel>
              <Select
                id="role"
                name="role"
                value={role}
                displayEmpty
                onChange={(event) => {
                  const nextRole = String(event.target.value) as 'operator' | 'quality' | 'manager' | '';
                  setRole(nextRole);
                  if (nextRole) {
                    setRoleError(false);
                    setRoleErrorMessage('');
                  }
                }}
                required
              >
                <MenuItem value="" disabled>
                  Choisissez votre rôle
                </MenuItem>
                <MenuItem value="operator">Opérateur</MenuItem>
                <MenuItem value="quality">Manager Qualité</MenuItem>
                <MenuItem value="manager">Manager</MenuItem>
              </Select>
              {roleError && (
                <Typography color="error" variant="caption">
                  {roleErrorMessage}
                </Typography>
              )}
            </FormControl>
            <FormControlLabel
              control={<Checkbox value="allowExtraEmails" color="primary" />}
              label="Je souhaite recevoir les nouveautés par email."
            />
            {serverError && (
              <Typography color="error" variant="body2" sx={{ textAlign: 'center' }}>
                {serverError}
              </Typography>
            )}
            <Button
              type="submit"
              fullWidth
              variant="contained"
              disabled={loading} sx={{
                py: 1.2,
                borderRadius: 99,
                fontWeight: 700,
                color: '#fff',
                border: 0,
                background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)',
                boxShadow: '0 12px 28px -12px rgba(59, 130, 246, 0.8)',
                '&:hover': { background: 'linear-gradient(135deg, #3b82f6 0%, #06b6d4 100%)', filter: 'brightness(1.08)' },
              }}
            >
              {loading ? 'Inscription...' : 'Créer mon compte'}
            </Button>
          </Box>
          <Divider>
            <Typography sx={{ color: 'text.secondary' }}>ou</Typography>
          </Divider>
          <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
            <Button
              fullWidth
              variant="outlined"
              onClick={handleGoogleSignUp}
              disabled={oauthLoading || !role}
              startIcon={<GoogleIcon />}
            >
              {oauthLoading ? 'Connexion...' : 'Continuer avec Google'}
            </Button>
            <Typography sx={{ textAlign: 'center' }}>
              Déjà un compte ?{' '}
              <Link
                href="/signin"
                variant="body2"
                sx={{ alignSelf: 'center' }}
              >
                Se connecter
              </Link>
            </Typography>
          </Box>
        </Card>
      </AuthShell>
    </AppTheme>
  );
}