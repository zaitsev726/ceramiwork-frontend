import { useNavigate } from 'react-router-dom';
import { useAppSelector } from '@/store';
import { routesPath } from '@/routes';
import { ParticipationType } from '@/clients/projects/steps';

/**
 * Хук для проверки возможности участия в проекте
 */
export const useParticipationValidation = () => {
  const navigate = useNavigate();
  const { individualUserPreview, organizationPreview } = useAppSelector(state => state.profile);
  const { authUserPreview } = useAppSelector(state => state.auth);

  const isGuest = () => {
    return authUserPreview?.roles === 'GUEST';
  };

  const canParticipate = (participationType: ParticipationType): boolean => {
    if (isGuest()) {
      return false;
    }

    if (
      participationType === ParticipationType.INDIVIDUAL &&
      !individualUserPreview?.personal?.id
    ) {
      return false;
    }

    if (participationType === ParticipationType.LEGAL && !organizationPreview?.authUserId) {
      return false;
    }

    return true;
  };

  const getButtonText = (
    participationType: ParticipationType,
    isLoading: boolean
  ): string | JSX.Element => {
    if (isLoading) {
      return 'Обработка...';
    }

    if (isGuest()) {
      return 'Авторизуйтесь для участия';
    }

    if (
      participationType === ParticipationType.INDIVIDUAL &&
      !individualUserPreview?.personal?.id
    ) {
      return 'Заполните данные ФизЛица';
    }

    if (participationType === ParticipationType.LEGAL && !organizationPreview?.authUserId) {
      return 'Заполните данные ЮрЛица';
    }

    return 'Подтвердить участие';
  };

  const redirectIfNeeded = (participationType: ParticipationType): boolean => {
    if (isGuest()) {
      navigate(routesPath.login);
      return true;
    }

    if (
      participationType === ParticipationType.INDIVIDUAL &&
      !individualUserPreview?.personal?.id
    ) {
      navigate(routesPath.profile);
      return true;
    }

    if (participationType === ParticipationType.LEGAL && !organizationPreview?.authUserId) {
      navigate(routesPath.profile);
      return true;
    }

    return false;
  };

  return {
    isGuest,
    canParticipate,
    getButtonText,
    redirectIfNeeded,
    individualUserPreview,
    organizationPreview,
    authUserPreview
  };
};
