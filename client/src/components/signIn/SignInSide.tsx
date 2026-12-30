import CssBaseline from '@mui/material/CssBaseline';
import AppTheme from '../../theme/AppTheme';
import AuthShell from '../auth/AuthShell';
import SignInCard from './SignInCard';

export default function SignInSide(props: { disableCustomTheme?: boolean }) {
  return (
    <AppTheme {...props}>
      <CssBaseline enableColorScheme />
      <AuthShell headline="Bon retour parmi nous." subtitle="Connectez-vous pour retrouver vos processus, vos mesures et vos alertes là où vous les avez laissés.">
        <SignInCard />
      </AuthShell>
    </AppTheme>
  );
}
