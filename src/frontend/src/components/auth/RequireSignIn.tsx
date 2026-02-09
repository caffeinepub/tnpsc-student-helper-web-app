import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Button } from '@/components/ui/button';
import { Lock } from 'lucide-react';

interface RequireSignInProps {
  children: React.ReactNode;
  message?: string;
}

export default function RequireSignIn({ children, message }: RequireSignInProps) {
  const { identity, login, isLoggingIn } = useInternetIdentity();

  if (!identity) {
    return (
      <Alert className="max-w-2xl mx-auto">
        <Lock className="h-4 w-4" />
        <AlertTitle>Sign in required</AlertTitle>
        <AlertDescription className="mt-2 space-y-3">
          <p>{message || 'Please sign in to access this feature and save your progress.'}</p>
          <Button onClick={login} disabled={isLoggingIn} size="sm">
            {isLoggingIn ? 'Signing in...' : 'Sign In'}
          </Button>
        </AlertDescription>
      </Alert>
    );
  }

  return <>{children}</>;
}
