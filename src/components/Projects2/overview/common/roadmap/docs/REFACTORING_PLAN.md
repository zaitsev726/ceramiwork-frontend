# План рефакторинга дорожной карты

## 🔴 Проблема

Текущая кодовая база дорожной карты **разрознена**:

```
Текущая структура:
├── admin/
│   ├── AdminRoadmapEditor.tsx     # Редактирование этапов
│   └── components/
│       ├── StepCreator.tsx        # Создание этапа (все типы смешаны)
│       └── TrancheManager.tsx     # Управление траншами
├── participant/
│   ├── ParticipantRoadmap.tsx     # Просмотр участника (логика дублируется)
│   ├── QuickActionCard.tsx        # Быстрые действия (ДУБЛИРУЕТ логику!)
│   └── components/
│       ├── DocumentSigner.tsx     # Подписание (общее)
│       ├── LandPlotStepCard.tsx   # LAND_PLOT карточка
│       └── MoneyTransfer.tsx      # Оплата (общее)
├── viewer/
│   └── RoadmapViewer.tsx          # Публичный просмотр (ещё одно дублирование)
└── shared/
    ├── StepCard.tsx               # Карточка этапа (пытается быть универсальной)
    └── TrancheCard.tsx            # Карточка транша
```

### Конкретные проблемы:

1. **Дублирование логики определения действий**
    - `QuickActionCard.tsx` содержит `determineFundraisingQuickAction`, `determineLandPlotQuickAction`,
      `determineTrancheQuickAction`
    - `ParticipantRoadmap.tsx` содержит свою логику определения что показывать
    - Изменение в одном месте не отражается в другом → **баги**

2. **Нет единого источника истины для типа этапа**
    - Логика LAND_PLOT размазана по: `StepCreator`, `StepCard`, `LandPlotStepCard`, `QuickActionCard`,
      `ParticipantRoadmap`, `RoadmapViewer`
    - Добавление нового типа этапа требует изменений в 6+ файлах

3. **Смешение режимов отображения**
    - Компоненты не знают в каком режиме работают
    - Условная логика `if (isAdmin)` разбросана по всему коду

---

## 🎯 Цель рефакторинга

**Организовать код по типам этапов**, а не по режимам отображения.

Каждый тип этапа должен быть **самодостаточным модулем**, содержащим:

- Типы и константы
- Логику определения действий
- Компоненты для всех режимов (admin, participant, viewer)
- Хуки для работы с API

---

## 🏗️ Предлагаемая структура

```
roadmap/
├── core/                          # Ядро системы
│   ├── types.ts                   # Общие типы
│   ├── constants.ts               # Общие константы
│   ├── StepRegistry.ts            # Реестр типов этапов
│   └── hooks/
│       └── useStepAction.ts       # Единый хук определения действий
│
├── steps/                         # Модули по типам этапов
│   ├── fundraising/               # 💰 FUNDRAISING
│   │   ├── index.ts               # Экспорт модуля
│   │   ├── types.ts               # Типы этапа
│   │   ├── constants.ts           # Константы (статусы, тексты)
│   │   ├── actions.ts             # Логика определения действий
│   │   └── components/
│   │       ├── FundraisingAdminCard.tsx      # Режим редактирования
│   │       ├── FundraisingParticipantCard.tsx # Режим участника
│   │       └── FundraisingViewerCard.tsx     # Публичный просмотр
│   │
│   ├── tranche-group/             # 🏗️ TRANCHE_GROUP
│   │   ├── index.ts
│   │   ├── types.ts
│   │   ├── constants.ts
│   │   ├── actions.ts             # Сложная логика траншей
│   │   └── components/
│   │       ├── TrancheGroupAdminCard.tsx
│   │       ├── TrancheGroupParticipantCard.tsx
│   │       ├── TrancheGroupViewerCard.tsx
│   │       └── shared/
│   │           ├── TrancheItem.tsx
│   │           └── ActItem.tsx
│   │
│   └── land-plot/                 # 🏞️ LAND_PLOT
│       ├── index.ts
│       ├── types.ts
│       ├── constants.ts
│       ├── actions.ts
│       └── components/
│           ├── LandPlotAdminCard.tsx
│           ├── LandPlotParticipantCard.tsx
│           └── LandPlotViewerCard.tsx
│
├── containers/                    # Контейнеры (собирают модули)
│   ├── AdminRoadmap.tsx           # Режим редактирования
│   ├── ParticipantRoadmap.tsx     # Режим участника
│   ├── ViewerRoadmap.tsx          # Публичный просмотр
│   └── QuickAction.tsx            # Быстрые действия (использует core/hooks)
│
└── shared/                        # Переиспользуемые компоненты
    ├── DocumentSigner.tsx
    ├── MoneyTransfer.tsx
    ├── SignatureConfirmDialog.tsx
    └── ExpandableCard.tsx
```

---

## 🔑 Ключевые концепции

### 1. Step Registry (Реестр этапов)

Единая точка регистрации всех типов этапов:

```typescript
// core/StepRegistry.ts

import { FundraisingStepModule } from '../steps/fundraising';
import { TrancheGroupStepModule } from '../steps/tranche-group';
import { LandPlotStepModule } from '../steps/land-plot';

export interface StepModule<TStep, TShare> {
  type: ProjectStepType;
  meta: {
    icon: string;
    label: string;
    description: string;
  };
  
  // Логика определения действий
  getAction: (share: TShare, step: TStep, role: UserRole) => StepAction | null;
  
  // Компоненты для разных режимов
  components: {
    Admin: FC<AdminCardProps<TStep>>;
    Participant: FC<ParticipantCardProps<TStep, TShare>>;
    Viewer: FC<ViewerCardProps<TStep>>;
  };
}

// Реестр всех типов
export const StepRegistry: Record<ProjectStepType, StepModule<any, any>> = {
  [ProjectStepType.FUNDRAISING]: FundraisingStepModule,
  [ProjectStepType.TRANCHE_GROUP]: TrancheGroupStepModule,
  [ProjectStepType.LAND_PLOT]: LandPlotStepModule,
};

// Утилиты для работы с реестром
export const getStepModule = (type: ProjectStepType) => StepRegistry[type];
export const getStepAction = (step, share, role) => {
  const module = getStepModule(step.type);
  return module?.getAction(share, step, role) ?? null;
};
```

### 2. Unified Action Interface (Единый интерфейс действий)

```typescript
// core/types.ts

export interface StepAction {
  type: ActionType;
  priority: number;           // Для сортировки (LAND_PLOT > TRANCHE > FUNDRAISING)
  actor: 'ADMIN' | 'BUYER';   // Кто должен выполнить
  
  // Данные для UI
  title: string;
  description: string;
  instruction?: string;       // Инструкция для пользователя
  
  // Данные для выполнения
  payload: {
    stepId: string;
    shareId?: string;
    documentId?: string;
    trancheId?: string;
  };
  
  // Компонент для выполнения действия
  ActionComponent: FC<ActionComponentProps>;
}

export enum ActionType {
  SIGN_DOCUMENT = 'SIGN_DOCUMENT',
  CONFIRM_SIGNATURE = 'CONFIRM_SIGNATURE',
  SEND_MONEY = 'SEND_MONEY',
  CONFIRM_MONEY = 'CONFIRM_MONEY',
  MANAGE_BUILDING = 'MANAGE_BUILDING',
  SIGN_ACT = 'SIGN_ACT',
}
```

### 3. Модуль типа этапа (пример LAND_PLOT)

```typescript
// steps/land-plot/index.ts

import { ProjectStepType } from '@/clients/projects/steps';
import { StepModule } from '../../core/StepRegistry';
import { getLandPlotAction } from './actions';
import { LandPlotAdminCard } from './components/LandPlotAdminCard';
import { LandPlotParticipantCard } from './components/LandPlotParticipantCard';
import { LandPlotViewerCard } from './components/LandPlotViewerCard';
import { LAND_PLOT_META } from './constants';

export const LandPlotStepModule: StepModule<LandPlotStep, LandPlotShare> = {
  type: ProjectStepType.LAND_PLOT,
  meta: LAND_PLOT_META,
  
  getAction: getLandPlotAction,
  
  components: {
    Admin: LandPlotAdminCard,
    Participant: LandPlotParticipantCard,
    Viewer: LandPlotViewerCard,
  },
};
```

```typescript
// steps/land-plot/actions.ts

import { InvestmentShareStatus } from '@/clients/projects/shares';
import { StepAction, ActionType } from '../../core/types';
import { LandPlotSignatureConfirm } from './components/LandPlotSignatureConfirm';

export const getLandPlotAction = (
  share: LandPlotShare,
  step: LandPlotStep,
  role: UserRole
): StepAction | null => {
  
  switch (share.status) {
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_ADMIN:
      if (role !== 'ADMIN') return null;
      return {
        type: ActionType.CONFIRM_SIGNATURE,
        priority: 100, // Высший приоритет
        actor: 'ADMIN',
        title: 'Подтвердить подпись контрагента',
        description: `Этап "${step.title}"`,
        instruction: 'Передайте документ продавцу земли для подписания...',
        payload: {
          stepId: step.id,
          shareId: share.id,
          documentId: share.document?.fileId,
        },
        ActionComponent: LandPlotSignatureConfirm,
      };
      
    case InvestmentShareStatus.WAITING_FOR_SIGNATURE_BY_CUSTOMER:
      if (role !== 'BUYER') return null;
      return {
        type: ActionType.CONFIRM_SIGNATURE,
        priority: 100,
        actor: 'BUYER',
        title: 'Подтвердить вашу подпись',
        description: `Этап "${step.title}"`,
        instruction: getEdoInstruction(share.participant?.participationType),
        payload: {
          stepId: step.id,
          shareId: share.id,
          documentId: share.document?.fileId,
        },
        ActionComponent: LandPlotSignatureConfirm,
      };
      
    // ... остальные статусы
    
    default:
      return null;
  }
};
```

---

## 📦 Использование после рефакторинга

### QuickAction (больше не дублирует логику)

```typescript
// containers/QuickAction.tsx

import { getStepAction, StepRegistry } from '../core/StepRegistry';

export const QuickAction: FC<{ projectId: string }> = ({ projectId }) => {
  const { steps, shares } = useProjectData(projectId);
  const userRole = useUserRole();
  
  // Собираем действия со ВСЕХ этапов через единый реестр
  const actions = shares
    .map(share => {
      const step = steps.find(s => s.id === share.stepId);
      if (!step) return null;
      return getStepAction(step, share, userRole);
    })
    .filter(Boolean)
    .sort((a, b) => b.priority - a.priority); // Сортировка по приоритету
  
  if (actions.length === 0) {
    return <NoActionPlaceholder />;
  }
  
  const topAction = actions[0];
  const { ActionComponent } = topAction;
  
  return (
    <QuickActionCard action={topAction}>
      <ActionComponent {...topAction.payload} role={userRole} />
    </QuickActionCard>
  );
};
```

### ParticipantRoadmap (универсальный рендер)

```typescript
// containers/ParticipantRoadmap.tsx

import { StepRegistry, getStepModule } from '../core/StepRegistry';

export const ParticipantRoadmap: FC<{ projectId: string }> = ({ projectId }) => {
  const { steps, shares } = useProjectData(projectId);
  const userRole = useUserRole();
  
  return (
    <div className="space-y-4">
      {steps.map(step => {
        const module = getStepModule(step.type);
        if (!module) return null;
        
        const { Participant: StepCard } = module.components;
        const stepShares = shares.filter(s => s.stepId === step.id);
        
        return (
          <StepCard
            key={step.id}
            step={step}
            shares={stepShares}
            userRole={userRole}
          />
        );
      })}
    </div>
  );
};
```

### Добавление нового типа этапа

При добавлении нового типа (например, `INFRASTRUCTURE`) нужно:

1. Создать папку `steps/infrastructure/`
2. Реализовать `InfrastructureStepModule`
3. Добавить в `StepRegistry`

**Всё!** Никаких изменений в `QuickAction`, `ParticipantRoadmap`, `ViewerRoadmap`.

---

## 📋 План миграции

### Фаза 1: Создание ядра (без ломания существующего кода)

| Задача                                | Файлы      | Риск |
|---------------------------------------|------------|------|
| Создать `core/types.ts`               | Новый файл | Нет  |
| Создать `core/StepRegistry.ts`        | Новый файл | Нет  |
| Создать `core/hooks/useStepAction.ts` | Новый файл | Нет  |

### Фаза 2: Модуляризация LAND_PLOT (самый простой)

| Задача                  | Из                                            | В                              |
|-------------------------|-----------------------------------------------|--------------------------------|
| Вынести типы            | `types/RoadmapTypes.ts`                       | `steps/land-plot/types.ts`     |
| Вынести константы       | `constants/RoadmapConstants.ts`               | `steps/land-plot/constants.ts` |
| Вынести логику действий | `QuickActionCard.tsx`                         | `steps/land-plot/actions.ts`   |
| Переместить компоненты  | `participant/components/LandPlotStepCard.tsx` | `steps/land-plot/components/`  |

### Фаза 3: Модуляризация TRANCHE_GROUP

| Задача                  | Комментарий                     |
|-------------------------|---------------------------------|
| Вынести типы            | Включая TrancheStatus           |
| Вынести логику действий | Сложная логика с актами         |
| Объединить компоненты   | TrancheCard, ActSigner в модуль |

### Фаза 4: Модуляризация FUNDRAISING

| Задача             | Комментарий                       |
|--------------------|-----------------------------------|
| Вынести типы       | Простой тип                       |
| Вынести логику     | Простая логика                    |
| Создать компоненты | Возможно переиспользование shared |

### Фаза 5: Замена контейнеров

| Задача                         | Комментарий                     |
|--------------------------------|---------------------------------|
| Новый `QuickAction.tsx`        | Использует `StepRegistry`       |
| Новый `ParticipantRoadmap.tsx` | Универсальный рендер            |
| Удалить дублирование           | Функции `determine*QuickAction` |

---

## ✅ Критерии успеха

1. **Единый источник истины** — логика действий определяется в одном месте для каждого типа
2. **Изоляция** — изменения в LAND_PLOT не затрагивают TRANCHE_GROUP
3. **Расширяемость** — добавление нового типа = создание модуля + регистрация
4. **Тестируемость** — `actions.ts` каждого модуля легко юнит-тестировать
5. **Отсутствие регрессий** — QuickAction и ParticipantRoadmap показывают одинаковые действия

---

## 🚦 Приоритет выполнения

```
1. [CRITICAL] Фаза 1 — создать ядро
2. [HIGH]     Фаза 2 — модуляризовать LAND_PLOT (текущая проблема)
3. [MEDIUM]   Фаза 3 — модуляризовать TRANCHE_GROUP
4. [LOW]      Фаза 4 — модуляризовать FUNDRAISING
5. [HIGH]     Фаза 5 — заменить контейнеры
```

---

**Дата создания:** 29.11.2025  
**Статус:** Предложение  
**Автор:** GitHub Copilot

