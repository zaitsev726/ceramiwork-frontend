import { FC } from 'react';
import { AdminRoadmap } from './containers/AdminRoadmap';
import { ParticipantRoadmap } from './containers/ParticipantRoadmap';
import { ViewerRoadmap } from './containers/ViewerRoadmap';

export type RoadmapMode = 'ADMIN_EDIT' | 'PARTICIPANT_VIEW' | 'PUBLIC_VIEW';

interface RoadmapContainerProps {
  projectId: string;
  mode?: RoadmapMode; // Если не указан, используется PUBLIC_VIEW
}

/**
 * Главный контейнер дорожной карты
 * Определяет режим отображения и рендерит соответствующий компонент
 *
 * РЕЖИМЫ:
 * - ADMIN_EDIT: Администратор заполняет дорожную карту (до публикации)
 * - PARTICIPANT_VIEW: Администратор или покупатель с доступом к действиям (после покупки)
 * - PUBLIC_VIEW: Публичный просмотр для всех остальных
 *
 * Логика определения режима (для будущей реализации):
 * 1. Получить текущего пользователя из state
 * 2. Проверить роль пользователя (isAdmin)
 * 3. Проверить участие в проекте (useFindAllInvestmentSharesQuery)
 * 4. Проверить статус проекта (опубликован или нет)
 * 5. Выбрать соответствующий режим согласно ROADMAP_IMPLEMENTATION_PLAN.md
 */
export const RoadmapContainer: FC<RoadmapContainerProps> = ({
  projectId,
  mode = 'PUBLIC_VIEW'
}) => {
  // TODO: Добавить автоматическое определение режима на основе:
  // const currentUser = useAppSelector((state) => state.auth.user);
  // const { data: sharesData } = useFindAllInvestmentSharesQuery({ ... });
  // const mode = determineMode(currentUser, sharesData, projectStatus);

  // Рендерим компонент в зависимости от режима
  switch (mode) {
    case 'ADMIN_EDIT':
      return <AdminRoadmap projectId={projectId} />;

    case 'PARTICIPANT_VIEW':
      return <ParticipantRoadmap projectId={projectId} />;

    case 'PUBLIC_VIEW':
    default:
      return <ViewerRoadmap projectId={projectId} />;
  }
};
