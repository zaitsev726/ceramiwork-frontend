import { FC, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';

import { ChangePasswordForm } from '@/components/PasswordRestore/ChangePassword';
import { EnterEmailForm } from '@/components/PasswordRestore/EnterEmail';
import { FollowRestoreLinkPending } from '@/components/PasswordRestore/FollowRestoreLinkPending';

enum RestoreSteps {
  EMAIL,
  PENDING,
  RESTORE
}

export const PasswordRestorePage: FC = () => {

  const [email, setEmail] = useState('');
  const [currentStep, setCurrentStep] = useState(RestoreSteps.EMAIL);
  const [requestToken, setRequestToken] = useState('');
  const [searchParams] = useSearchParams();

  useEffect(() => {
    const tempToken = searchParams.get('token');
    if (tempToken) {
      setRequestToken(tempToken);
      setCurrentStep(RestoreSteps.RESTORE);
    }
  }, [searchParams]);

  switch (currentStep) {
    case RestoreSteps.EMAIL:
      return (
        <EnterEmailForm
          setNextStep={() => setCurrentStep(RestoreSteps.PENDING)}
          setEmail={setEmail}
        />
      );
    case RestoreSteps.PENDING:
      return <FollowRestoreLinkPending email={email} />;
    case RestoreSteps.RESTORE:
      return <ChangePasswordForm requestToken={requestToken} />;
  }
};
