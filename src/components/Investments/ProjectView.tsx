import { FC } from 'react';
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';
import { InvestorProjectView } from './InvestorProjectView';
import { AdminProjectView } from './AdminProjectView';

/**
 * Универсальный компонент просмотра проекта
 * Показывает разный контент в зависимости от роли пользователя:
 * - ADMIN: AdminProjectView с дорожной картой и статистикой долей
 * - CUSTOMER/другие: InvestorProjectView с документами и ходом строительства
 */
export const ProjectView: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);

  // Определяем роль пользователя
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  // Показываем соответствующий компонент в зависимости от роли
  if (isAdmin) {
    return <AdminProjectView />;
  }

  return <InvestorProjectView />;
};

export default ProjectView;
