# useProjectRoadmapType Hook

Переиспользуемый хук и компонент-обертка для автоматического определения типа дорожной карты на основе типа проекта.

## Использование

### Компонент WithProjectRoadmapType (рекомендуется)

Наиболее простой способ - использовать компонент-обертку:

```tsx
import { WithProjectRoadmapType } from '@/components/Projects2/overview/common/roadmap';

export const MyComponent = ({ projectId }) => {
  return (
    <WithProjectRoadmapType projectId={projectId}>
      {({ projectType, projectName, projectId }) => (
        <div>
          <h1>{projectName}</h1>
          <p>Тип: {projectType}</p>
          {/* Ваш контент здесь */}
        </div>
      )}
    </WithProjectRoadmapType>
  );
};
```

### Хук useProjectRoadmapType

Если нужен прямой доступ к query:

```tsx
import { useProjectRoadmapType, getRoadmapType } from '@/components/Projects2/overview/common/roadmap';

export const MyComponent = ({ projectId }) => {
  const projectQuery = useProjectRoadmapType(projectId);
  
  return (
    <QueryHandler {...projectQuery}>
      {(project) => {
        const roadmapType = getRoadmapType(project.type);
        
        if (!roadmapType) {
          return <div>Дорожная карта недоступна</div>;
        }
        
        return <div>Тип: {roadmapType}</div>;
      }}
    </QueryHandler>
  );
};
```

### Утилита getRoadmapType

Для преобразования типа проекта в тип дорожной карты:

```tsx
import { getRoadmapType } from '@/components/Projects2/overview/common/roadmap';
import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

const roadmapType = getRoadmapType(ProjectType.LOAN_AGREEMENT); // 'FUNDRAISING'
const roadmapType2 = getRoadmapType(ProjectType.PURCHASE_AGREEMENT); // 'TRANCHE_GROUP'
const roadmapType3 = getRoadmapType(ProjectType.GROUP); // null
```

## Типы

### RoadmapProjectType

```tsx
type RoadmapProjectType = 'FUNDRAISING' | 'TRANCHE_GROUP';
```

### Маппинг типов проекта

- `ProjectType.LOAN_AGREEMENT` → `'FUNDRAISING'` (долевой проект)
- `ProjectType.PURCHASE_AGREEMENT` → `'TRANCHE_GROUP'` (траншевый проект)
- `ProjectType.GROUP` → `null` (дорожная карта не поддерживается)

## Примеры использования

### В RoadmapViewer

```tsx
export const RoadmapViewer: FC<{ projectId: string }> = ({ projectId }) => {
  return (
    <WithProjectRoadmapType projectId={projectId}>
      {({ projectType }) => (
        <RoadmapViewerContent projectId={projectId} projectType={projectType} />
      )}
    </WithProjectRoadmapType>
  );
};
```

### В AdminRoadmapEditor

```tsx
export const AdminRoadmapEditor: FC<{ projectId: string }> = ({ projectId }) => {
  return (
    <WithProjectRoadmapType projectId={projectId}>
      {({ projectType, projectName }) => (
        <AdminRoadmapEditorContent 
          projectId={projectId} 
          projectType={projectType}
          projectName={projectName}
        />
      )}
    </WithProjectRoadmapType>
  );
};
```

### В будущем ParticipantRoadmap

```tsx
export const ParticipantRoadmap: FC<{ projectId: string }> = ({ projectId }) => {
  return (
    <WithProjectRoadmapType projectId={projectId}>
      {({ projectType, projectName }) => (
        <ParticipantRoadmapContent 
          projectId={projectId} 
          projectType={projectType}
          projectName={projectName}
        />
      )}
    </WithProjectRoadmapType>
  );
};
```

## Преимущества

1. **DRY принцип** - логика определения типа в одном месте
2. **Переиспользуемость** - работает во всех режимах (ADMIN_EDIT, PARTICIPANT_VIEW, PUBLIC_VIEW)
3. **Безопасность типов** - TypeScript проверяет корректность использования
4. **Простота** - не нужно передавать projectType через props
5. **Консистентность** - одинаковая логика во всех компонентах
