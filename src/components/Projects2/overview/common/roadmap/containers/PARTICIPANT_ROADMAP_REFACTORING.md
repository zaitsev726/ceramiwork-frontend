# Рефакторинг ParticipantRoadmap - Migration Guide

## 📋 Обзор изменений

**Дата:** 30.11.2025  
**Цель:** Устранение хардкод-логики рендеринга этапов, использование StepRegistry паттерна

## 🎯 Проблема (До рефакторинга)

### Старый подход - Хардкод логика

```tsx
// ❌ ПЛОХО - ParticipantRoadmap.tsx (старый)
const TrancheGroupParticipantView: FC = ({ steps, currentUserRole }) => {
  return (
    <div className='space-y-6'>
      {steps.map((step) => {
        // Хардкод: проверка типа этапа
        if (step.type === 'LAND_PLOT') {
          return <LandPlotStepView ... />;
        }
        
        // Хардкод: кастомная логика для траншей
        return <TrancheGroupView ... />;
      })}
    </div>
  );
};

// Каждый тип этапа имел свою реализацию прямо в ParticipantRoadmap
const LandPlotStepView: FC = ({ step }) => { ... };
const TrancheGroupView: FC = ({ step }) => { ... };
const FundraisingParticipantView: FC = ({ steps }) => { ... };
```

### Проблемы старого подхода:

1. ❌ **Нарушение Open/Closed Principle** - добавление нового типа этапа требует изменения ParticipantRoadmap
2. ❌ **Дублирование кода** - логика рендеринга размазана по всему файлу (~800 строк)
3. ❌ **Tight coupling** - ParticipantRoadmap знает о всех типах этапов
4. ❌ **Сложность тестирования** - нельзя протестировать отдельный тип этапа
5. ❌ **Нарушение SRP** - ParticipantRoadmap отвечает за логику ВСЕХ типов этапов

---

## ✅ Решение (После рефакторинга)

### Новый подход - Registry Pattern

```tsx
// ✅ ХОРОШО - ParticipantRoadmap.tsx (новый)
const StepsRenderer: FC = ({ steps, currentUserRole }) => {
  return (
    <div className="space-y-6">
      {steps.map((step) => (
        <StepWithShares
          key={step.id}
          step={step}
          currentUserRole={currentUserRole}
        />
      ))}
    </div>
  );
};

const StepWithShares: FC = ({ step, currentUserRole }) => {
  const sharesQuery = useWrappedRTKQuery(
    useFindAllInvestmentSharesQuery({ stepsIds: [step.id] })
  );

  return (
    <QueryHandler {...sharesQuery}>
      {(sharesData) => (
        <ParticipantStepCard
          step={step}
          shares={sharesData.data}
          userRole={currentUserRole}
        />
      )}
    </QueryHandler>
  );
};
```

### Преимущества нового подхода:

1. ✅ **Open/Closed Principle** - ParticipantRoadmap закрыт для изменений, открыт для расширения
2. ✅ **Единая точка входа** - ParticipantStepCard автоматически определяет компонент через Registry
3. ✅ **Loose coupling** - ParticipantRoadmap не знает о конкретных типах этапов
4. ✅ **Простота тестирования** - каждый тип этапа тестируется независимо
5. ✅ **SRP** - ParticipantRoadmap отвечает только за загрузку и передачу данных

---

## 🏗️ Архитектура

### Иерархия компонентов

```
ParticipantRoadmap (контейнер)
  │
  ├─ ParticipantRoadmapContent (загрузка этапов)
  │   │
  │   ├─ RoadmapHeader (заголовок)
  │   │
  │   └─ StepsRenderer (итератор этапов)
  │       │
  │       └─ StepWithShares (загрузка долей)
  │           │
  │           └─ ParticipantStepCard (универсальный рендерер)
  │               │
  │               ├─ [LAND_PLOT] → LandPlotParticipantCard
  │               ├─ [FUNDRAISING] → FundraisingParticipantCard
  │               └─ [TRANCHE_GROUP] → TrancheGroupParticipantWrapper
  │                                     │
  │                                     └─ TrancheGroupParticipantCard
```

---

## 📦 Новые компоненты

### 1. ParticipantStepCard

**Путь:** `/containers/ParticipantStepCard.tsx`

**Назначение:** Универсальный рендерер этапов, использует StepRegistry

```tsx
interface ParticipantStepCardProps {
  step: ProjectStepResponse;
  shares: InvestmentShareViewPreview[];
  userRole: UserRole;
  additionalProps?: Record<string, any>;
}

export const ParticipantStepCard: FC<ParticipantStepCardProps> = ({
  step,
  shares,
  userRole
}) => {
  // Специальная обработка для TRANCHE_GROUP
  if (step.type === ProjectStepType.TRANCHE_GROUP) {
    return <TrancheGroupParticipantWrapper ... />;
  }

  // Получаем модуль из реестра
  const module = getStepModule(step.type);
  
  if (!module) {
    return <ErrorPlaceholder />;
  }

  const ParticipantComponent = module.components.Participant;
  
  return <ParticipantComponent step={step} shares={shares} userRole={userRole} />;
};
```

**Особенности:**

- Автоматически определяет компонент через `getStepModule(step.type)`
- Специальная логика для TRANCHE_GROUP (требует загрузки траншей)
- Fallback для неизвестных типов этапов

---

### 2. TrancheGroupParticipantWrapper

**Путь:** `/containers/wrappers/TrancheGroupParticipantWrapper.tsx`

**Назначение:** Адаптер для TrancheGroupParticipantCard (загружает транши)

```tsx
export const TrancheGroupParticipantWrapper: FC = ({ step, shares, userRole }) => {
  const tranchesQuery = useWrappedRTKQuery(
    useFindAllTranchesQuery({ stepId: step.id })
  );

  return (
    <QueryHandler {...tranchesQuery}>
      {(tranchesData) => {
        const tranches = tranchesData.data;
        const share = shares[0] || null;

        return (
          <TrancheGroupParticipantCard
            step={step}
            tranches={tranches}
            share={share}
            currentUserRole={userRole}
          />
        );
      }}
    </QueryHandler>
  );
};
```

**Почему нужен?**

- TrancheGroupParticipantCard требует `tranches` и `share`, не `shares[]`
- Wrapper загружает транши и адаптирует интерфейс

---

## 🔄 Сравнение: До и После

### Статистика кода

| Метрика                    | До рефакторинга              | После рефакторинга | Изменение |
|----------------------------|------------------------------|--------------------|-----------|
| **Строк кода**             | ~800 строк                   | ~240 строк         | **-70%**  |
| **Компоненты в файле**     | 10+                          | 5                  | **-50%**  |
| **Хардкод проверок типов** | 5 (`if (step.type === ...)`) | 1 (в wrapper)      | **-80%**  |
| **Зависимостей от steps/** | 3 (прямые импорты)           | 0                  | **-100%** |

---

### До: Добавление нового типа этапа

```tsx
// 1. Обновить ParticipantRoadmap.tsx (+100 строк)
const NewStepView: FC = ({ step }) => { ... };

// 2. Добавить проверку в TrancheGroupParticipantView
if (step.type === 'NEW_STEP') {
  return <NewStepView ... />;
}

// 3. Импортировать компонент
import { NewStepParticipantCard } from '../steps/new-step';
```

**Проблема:** 3 файла изменяются, хардкод логика растет

---

### После: Добавление нового типа этапа

```tsx
// 1. Создать модуль в /steps/new-step/index.ts
export const NewStepModule: StepModule = {
  type: ProjectStepType.NEW_STEP,
  meta: NEW_STEP_META,
  actionPriority: 50,
  getAction: getNewStepAction,
  components: {
    Admin: NewStepAdminCard,
    Participant: NewStepParticipantCard, // ← Готово!
    Viewer: NewStepViewerCard
  }
};

registerStepModule(NewStepModule);
```

**Преимущество:** Только 1 файл, ParticipantRoadmap не меняется

---

## 📚 API Reference

### ParticipantRoadmap

```tsx
interface ParticipantRoadmapProps {
  projectId: string;
  currentUserRole?: UserRole;
}
```

**Использование:**

```tsx
<ParticipantRoadmap projectId="123" currentUserRole="BUYER" />
```

---

### ParticipantStepCard

```tsx
interface ParticipantStepCardProps {
  step: ProjectStepResponse;
  shares: InvestmentShareViewPreview[];
  userRole: UserRole;
  additionalProps?: Record<string, any>;
}
```

**Использование:**

```tsx
<ParticipantStepCard
  step={step}
  shares={userShares}
  userRole="BUYER"
/>
```

---

## 🧪 Тестирование

### Тестирование ParticipantRoadmap

```tsx
it('должен отрендерить все этапы через ParticipantStepCard', () => {
  const steps = [
    { id: '1', type: 'LAND_PLOT', ... },
    { id: '2', type: 'FUNDRAISING', ... }
  ];
  
  render(<ParticipantRoadmap projectId="123" />);
  
  // ParticipantStepCard должен вызваться 2 раза
  expect(screen.getAllByTestId('participant-step-card')).toHaveLength(2);
});
```

### Тестирование ParticipantStepCard

```tsx
it('должен отрендерить компонент из Registry', () => {
  const step = { type: 'LAND_PLOT', ... };
  const shares = [{ id: '1', ... }];
  
  render(<ParticipantStepCard step={step} shares={shares} userRole="BUYER" />);
  
  // LandPlotParticipantCard должен отрендериться
  expect(screen.getByText('Покупка земли')).toBeInTheDocument();
});
```

---

## ⚠️ Breaking Changes

### Удалены компоненты

Следующие компоненты были **удалены** из ParticipantRoadmap.tsx:

- `FundraisingParticipantView`
- `ShareCollapsibleCard`
- `TrancheGroupParticipantView`
- `LandPlotStepView`
- `TrancheGroupView`
- `TrancheParticipantCard`

**Миграция:** Используйте соответствующие компоненты из `/steps/*/components/`:

- `FundraisingParticipantCard` из `/steps/fundraising`
- `LandPlotParticipantCard` из `/steps/land-plot`
- `TrancheGroupParticipantCard` из `/steps/tranche-group`

---

### Удалены функции

- `getShareStatusBadge()` → используй `getStatusBadgeVariant()` из `core/utils.ts`
- `getTrancheStatusBadge()` → используй `getTrancheStatusBadgeVariant()` из `tranche-group/constants.ts`

---

## 📖 См. также

- `/core/StepRegistry.ts` - Документация по Registry паттерну
- `/steps/*/index.ts` - Примеры регистрации модулей
- `RoadmapStepCard.README.md` - Стилевые компоненты
- `ExpandableCard.README.md` - Раскрывающиеся карточки

---

**Автор:** Integration Engineer Agent  
**Дата:** 30.11.2025  
**Версия:** 2.0.0
