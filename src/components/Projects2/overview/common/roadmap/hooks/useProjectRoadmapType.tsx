import { FC, ReactNode } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindProjectByIdQuery } from '@/clients/projects';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';
import { Card, CardContent } from '@/components/ui/card';

export type RoadmapProjectType = 'FUNDRAISING' | 'TRANCHE_GROUP';

/**
 * Хук для получения типа дорожной карты на основе типа проекта
 * 
 * @param projectId - ID проекта
 * @returns Обернутый RTK Query результат с данными проекта
 */
export const useProjectRoadmapType = (projectId: string) => {
  return useWrappedRTKQuery(useFindProjectByIdQuery(projectId));
};

/**
 * Определяет тип дорожной карты на основе типа проекта
 * 
 * @param projectType - Тип проекта из API
 * @returns Тип дорожной карты или null для групповых проектов
 */
export const getRoadmapType = (projectType: ProjectType): RoadmapProjectType | null => {
  if (projectType === ProjectType.GROUP) {
    return null; // Групповые проекты не поддерживают дорожную карту
  }
  
  return projectType === ProjectType.LOAN_AGREEMENT 
    ? 'FUNDRAISING' 
    : 'TRANCHE_GROUP';
};

interface WithProjectRoadmapTypeProps {
  projectId: string;
  children: (data: {
    projectType: RoadmapProjectType;
    projectName: string;
    projectId: string;
  }) => ReactNode;
  fallbackMessage?: string;
}

/**
 * Компонент-обертка для получения и определения типа дорожной карты
 * Используется во всех режимах: ADMIN_EDIT, PARTICIPANT_VIEW, PUBLIC_VIEW
 * 
 * @example
 * ```tsx
 * <WithProjectRoadmapType projectId={projectId}>
 *   {({ projectType, projectName }) => (
 *     <YourComponent projectType={projectType} projectName={projectName} />
 *   )}
 * </WithProjectRoadmapType>
 * ```
 */
export const WithProjectRoadmapType: FC<WithProjectRoadmapTypeProps> = ({ 
  projectId, 
  children,
  fallbackMessage = 'Дорожная карта не предусмотрена для групповых проектов'
}) => {
  const projectQuery = useProjectRoadmapType(projectId);

  return (
    <QueryHandler {...projectQuery}>
      {(project) => {
        const roadmapType = getRoadmapType(project.type);
        
        // Групповые проекты не поддерживают дорожную карту
        if (!roadmapType) {
          return (
            <Card className="bg-muted/50">
              <CardContent className="py-12">
                <p className="text-center text-muted-foreground">
                  {fallbackMessage}
                </p>
              </CardContent>
            </Card>
          );
        }

        return (
          <>
            {children({
              projectType: roadmapType,
              projectName: project.title,
              projectId: project.id,
            })}
          </>
        );
      }}
    </QueryHandler>
  );
};
