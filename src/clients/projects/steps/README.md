# Project Steps API Client

RTK Query API клиент для работы с этапами проектов и их шаблонами документов.

## 📁 Структура

```
src/clients/projects/steps/
├── projectStepsApi.ts                    # Основной API для этапов проекта
├── fundraisingStepsApi.ts                # API для этапов сбора средств
├── trancheGroupStepsApi.ts               # API для этапов групп траншей
├── tranchesApi.ts                        # API для траншей внутри групп траншей
├── projectDocumentTemplatesApi.ts        # API для шаблонов документов
├── index.ts                              # Экспорты всех API и типов
└── dto/                                  # TypeScript DTO
    ├── Monetary.ts                       # Денежные типы
    ├── FileInfoPreview.ts                # Типы файлов
    ├── data/                             # Фильтры и enum'ы
    │   ├── ProjectStepType.ts
    │   ├── ProjectStepsFilter.ts
    │   ├── FundraisingStepStatus.ts
    │   ├── FundraisingStepPayload.ts
    │   ├── LandPlotStepStatus.ts
    │   ├── LandPlotStepPayload.ts
    │   ├── LandPlotStepFilter.ts
    │   ├── TrancheGroupStepStatus.ts
    │   ├── TrancheStatus.ts
    │   ├── TrancheFilter.ts
    │   ├── DocumentType.ts
    │   ├── ParticipationType.ts
    │   ├── ProjectsDocumentTemplatesFilter.ts
    │   ├── ProjectTypifiedStepPayload.ts
    │   └── TrancheGroupPayload.ts
    ├── request/                          # Запросы
    │   ├── CreateProjectStepRequest.ts
    │   ├── PatchFundraisingStepRequest.ts
    │   ├── PatchLandPlotStepRequest.ts
    │   ├── PatchTrancheGroupStepRequest.ts
    │   ├── CreateTrancheRequest.ts
    │   ├── PatchTrancheRequest.ts
    │   └── UpsertProjectDocumentTemplateRequest.ts
    └── response/                         # Ответы
        ├── ProjectStepPreview.ts
        ├── ProjectStepResponse.ts
        ├── FundraisingStepResponse.ts
        ├── LandPlotStepResponse.ts
        ├── TrancheGroupResponse.ts
        ├── TrancheResponse.ts
        ├── ProjectDocumentTemplatePreview.ts
        └── ProjectDocumentTemplateViewPreview.ts
```

## 🚀 Использование

### Основные этапы проекта

```typescript
import {
  useFindAllProjectStepsQuery,
  useCreateProjectStepMutation,
  useDeleteProjectStepMutation,
  ProjectStepType,
  FundraisingStepPayload
} from '@/clients/projects/steps';

function ProjectStepsComponent({ projectId }: { projectId: string }) {
  // Получение списка этапов
  const { data: steps, isLoading } = useFindAllProjectStepsQuery({
    projectId,
    pageNum: 0,
    pageSize: 10
  });

  // Создание нового этапа
  const [createStep, { isLoading: isCreating }] = useCreateProjectStepMutation();

  // Удаление этапа
  const [deleteStep] = useDeleteProjectStepMutation();

  const handleCreateFundraisingStep = async () => {
    const payload: FundraisingStepPayload = {
      type: ProjectStepType.FUNDRAISING,
      amount: 1000000
    };

    await createStep({
      projectId,
      request: {
        title: 'Сбор средств на строительство',
        payload
      }
    });
  };

  return (
    <div>
      {steps?.data?.map(step => (
        <div key={step.id}>
          <h3>{step.title}</h3>
          <p>Тип: {step.type}</p>
          <button onClick={() => deleteStep(step.id)}>
            Удалить
          </button>
        </div>
      ))}
      
      <button onClick={handleCreateFundraisingStep} disabled={isCreating}>
        Создать этап сбора средств
      </button>
    </div>
  );
}
```

### Этапы сбора средств

```typescript
import {
  usePatchFundraisingStepMutation,
  FundraisingStepStatus
} from '@/clients/projects/steps';

function FundraisingStepComponent({ stepId }: { stepId: string }) {
  const [patchStep, { isLoading }] = usePatchFundraisingStepMutation();

  const handleUpdateStep = async () => {
    await patchStep({
      stepId,
      request: {
        status: FundraisingStepStatus.IN_PROGRESS,
        amount: 1500000
      }
    });
  };

  return (
    <button onClick={handleUpdateStep} disabled={isLoading}>
      Запустить сбор средств
    </button>
  );
}
```

### Этапы покупки земельного участка

```typescript
import {
  usePatchLandPlotStepMutation,
  LandPlotStepStatus
} from '@/clients/projects/steps';

function LandPlotStepComponent({ stepId }: { stepId: string }) {
  const [patchStep, { isLoading }] = usePatchLandPlotStepMutation();

  const handleUpdateStep = async () => {
    await patchStep({
      stepId,
      request: {
        title: 'Покупка участка на ул. Садовая',
        amount: 3000000,
        status: LandPlotStepStatus.IN_PROGRESS
      }
    });
  };

  return (
    <button onClick={handleUpdateStep} disabled={isLoading}>
      Обновить этап покупки земли
    </button>
  );
}
```

### Этапы групп траншей

```typescript
import {
  usePatchTrancheGroupStepMutation,
  TrancheGroupStepStatus
} from '@/clients/projects/steps';

function TrancheGroupStepComponent({ stepId }: { stepId: string }) {
  const [patchStep, { isLoading }] = usePatchTrancheGroupStepMutation();

  const handleCompleteStep = async () => {
    await patchStep({
      stepId,
      request: {
        status: TrancheGroupStepStatus.COMPLETED
      }
    });
  };

  return (
    <button onClick={handleCompleteStep} disabled={isLoading}>
      Завершить этап
    </button>
  );
}
```

### Траншы

```typescript
import {
  useFindAllTranchesQuery,
  useCreateTrancheMutation,
  usePatchTrancheMutation,
  useDeleteTrancheMutation,
  TrancheStatus
} from '@/clients/projects/steps';

function TranchesComponent({ trancheGroupStepId }: { trancheGroupStepId: string }) {
  // Получение списка траншей
  const { data: tranches, isLoading } = useFindAllTranchesQuery({
    trancheGroupStepId,
    pageNum: 0,
    pageSize: 10
  });

  // Создание нового транша
  const [createTranche, { isLoading: isCreating }] = useCreateTrancheMutation();

  // Обновление транша
  const [patchTranche] = usePatchTrancheMutation();

  // Удаление транша
  const [deleteTranche] = useDeleteTrancheMutation();

  const handleCreateTranche = async () => {
    await createTranche({
      stepId: trancheGroupStepId,
      request: {
        title: 'Первый этаж',
        amount: 5000000
      }
    });
  };

  const handleUpdateStatus = async (trancheId: string) => {
    await patchTranche({
      trancheId,
      request: {
        status: TrancheStatus.BUILDING_IN_PROGRESS
      }
    });
  };

  return (
    <div>
      {tranches?.data?.map(tranche => (
        <div key={tranche.id}>
          <h4>{tranche.title}</h4>
          <p>Сумма: {tranche.amount.amount} руб.</p>
          <p>Статус: {tranche.status}</p>
          <button onClick={() => handleUpdateStatus(tranche.id)}>
            Начать строительство
          </button>
          <button onClick={() => deleteTranche(tranche.id)}>
            Удалить
          </button>
        </div>
      ))}
      
      <button onClick={handleCreateTranche} disabled={isCreating}>
        Создать транш
      </button>
    </div>
  );
}
```

### Шаблоны документов

```typescript
import {
  useFindAllProjectDocumentTemplatesQuery,
  useUpsertProjectDocumentTemplateMutation,
  useDeleteProjectDocumentTemplateMutation,
  useGetPossibleTemplateTypesQuery,
  useGetPossibleParticipantsTypesQuery,
  DocumentType,
  ParticipationType,
  ProjectStepType
} from '@/clients/projects/steps';

function DocumentTemplatesComponent({ projectId }: { projectId: string }) {
  // Получение шаблонов
  const { data: templates } = useFindAllProjectDocumentTemplatesQuery({
    projectId,
    pageNum: 0,
    pageSize: 10
  });

  // Создание/обновление шаблона
  const [upsertTemplate] = useUpsertProjectDocumentTemplateMutation();

  // Удаление шаблона
  const [deleteTemplate] = useDeleteProjectDocumentTemplateMutation();

  // Получение возможных типов
  const { data: documentTypes } = useGetPossibleTemplateTypesQuery();
  const { data: participantTypes } = useGetPossibleParticipantsTypesQuery();

  const handleCreateTemplate = async (fileId: string) => {
    await upsertTemplate({
      fileId,
      projectId,
      stepType: ProjectStepType.FUNDRAISING,
      documentType: DocumentType.MAIN_DOCUMENT,
      participationType: ParticipationType.INDIVIDUAL
    });
  };

  return (
    <div>
      {templates?.data?.map(template => (
        <div key={template.fileInfo.id}>
          <p>Файл: {template.fileInfo.filenameData?.name}</p>
          <p>Тип документа: {template.documentType}</p>
          <p>Тип участника: {template.participationType}</p>
          <button onClick={() => deleteTemplate(template.fileInfo.id)}>
            Удалить
          </button>
        </div>
      ))}
      
      <div>
        <h4>Доступные типы документов:</h4>
        {documentTypes?.map(type => (
          <span key={type}>{type} </span>
        ))}
      </div>
      
      <div>
        <h4>Доступные типы участников:</h4>
        {participantTypes?.map(type => (
          <span key={type}>{type} </span>
        ))}
      </div>
    </div>
  );
}
```

## 🔄 API Endpoints

### Project Steps API

- `GET /v1/projects/steps` - Получение списка этапов
- `POST /v1/projects/{projectId}/steps` - Создание этапа
- `DELETE /v1/projects/steps/{stepId}` - Удаление этапа

### Fundraising Steps API

- `PATCH /v1/projects/steps/FUNDRAISING/{stepId}` - Обновление этапа сбора средств

### Land Plot Steps API

- `PATCH /v1/projects/steps/LAND_PLOT/{stepId}` - Обновление этапа покупки земельного участка

### Tranche Group Steps API

- `PATCH /v1/projects/steps/TRANCHE_GROUP/{stepId}` - Обновление этапа групп траншей

### Tranches API

- `GET /v1/projects/steps/TRANCHE_GROUP/tranches` - Получение списка траншей
- `POST /v1/projects/steps/TRANCHE_GROUP/{stepId}/tranches` - Создание транша
- `PATCH /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}` - Обновление транша
- `DELETE /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}` - Удаление транша

### Project Document Templates API

- `GET /v1/projects/documents/templates` - Получение шаблонов документов
- `POST /v1/projects/documents/templates` - Создание/обновление шаблона
- `DELETE /v1/projects/documents/templates/{fileId}` - Удаление шаблона
- `GET /v1/projects/documents/templates/types` - Получение типов документов
- `GET /v1/projects/documents/templates/participants` - Получение типов участников

## 🏷️ Типы и статусы

### ProjectStepType
- `FUNDRAISING` - Сбор средств (завершается при достижении целевой суммы)
- `LAND_PLOT` - Покупка земельного участка (этап покупки земли)
- `TRANCHE_GROUP` - Группа траншей (начинается после подписания документов)

### FundraisingStepStatus
- `NEW` - Новый этап
- `IN_PROGRESS` - В процессе сбора средств
- `COMPLETED` - Средства собраны

### LandPlotStepStatus

- `NEW` - Новый этап
- `IN_PROGRESS` - В процессе покупки земли
- `COMPLETED` - Средства собраны

### TrancheGroupStepStatus
- `NEW` - Новый
- `IN_PROGRESS` - В процессе
- `COMPLETED` - Завершен

### TrancheStatus
- `NEW` - Новый
- `MONEY_COLLECTION` - Ожидается сбор средств
- `BUILDING_IN_PROGRESS` - Строительство в процессе (сбор средств завершен)
- `BUILDING_COMPLETED` - Строительство завершено
- `TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN` - Ожидается подписание акта приема-передачи администратором
- `TRANCHE_AWAITS_SIGNING_ACT_BY_CUSTOMER` - Ожидается подписание акта приема-передачи покупателем
- `COMPLETED` - Завершен

### DocumentType
- `MAIN_DOCUMENT` - Основной документ

### ParticipationType
- `LEGAL` - Юридическое лицо
- `INDIVIDUAL` - Физическое лицо

## 🔧 Интеграция

Для интеграции с Redux store добавьте в `src/store/index.ts`:

```typescript
import { 
  projectStepsApi, 
  fundraisingStepsApi, 
  trancheGroupStepsApi, 
  projectDocumentTemplatesApi,
  tranchesApi
} from '@/clients/projects/steps';

// В reducers
[projectStepsApi.reducerPath]: projectStepsApi.reducer,
[fundraisingStepsApi.reducerPath]: fundraisingStepsApi.reducer,
[trancheGroupStepsApi.reducerPath]: trancheGroupStepsApi.reducer,
[projectDocumentTemplatesApi.reducerPath]: projectDocumentTemplatesApi.reducer,
[tranchesApi.reducerPath]: tranchesApi.reducer,

// В middleware
.concat(projectStepsApi.middleware)
.concat(fundraisingStepsApi.middleware)
.concat(trancheGroupStepsApi.middleware)
.concat(projectDocumentTemplatesApi.middleware)
.concat(tranchesApi.middleware)
```

## 📝 Payload структуры

### FundraisingStepPayload
```typescript
{
  type: ProjectStepType.FUNDRAISING,
  amount: number // Сумма для сбора в рублях
}
```

### LandPlotStepPayload

```typescript
{
  type: ProjectStepType.LAND_PLOT,
  amount: number // Стоимость земельного участка в рублях
}
```

### TrancheGroupPayload
```typescript
{
  type: ProjectStepType.TRANCHE_GROUP
  // Дополнительные поля пока не требуются
}
```

Все API клиенты готовы к использованию! 🚀