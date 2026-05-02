# 🚀 Дорожная карта - Быстрая справка

## 📚 Основные документы

- **[ROADMAP_API_MAPPING.md](./ROADMAP_API_MAPPING.md)** - Полное маппинг API операций
- **[README.md](./README.md)** - Описание бизнес-логики

---

## 🎯 Краткая сводка по типам проектов

### Долевой проект (FUNDRAISING)

**Основной flow:**
```
1. Создание этапа сбора → 2. Загрузка шаблонов ДДУ → 
3. Участие пользователя → 4. Подписание ДДУ → 
5. Оплата доли → 6. Строительство → 7. Завершение
```

**Ключевые API:**
- `useCreateProjectStepMutation()` - создание этапа
- `useUpsertProjectDocumentTemplateMutation()` - шаблоны
- `useCreateShareMutation()` ⚠️ - участие (требует реализации)
- `usePatchFundraisingStepMutation()` - управление этапом

---

### Траншевый проект (TRANCHE_GROUP)

**Основной flow:**
```
1. Создание группы → 2. Загрузка шаблонов документов → 
3. Создание траншей → 4. Загрузка шаблонов актов →
5. Участие покупателя → 6. Подписание документа группы →
7. Цикл по траншам:
   - Оплата → Строительство → Подписание акта → Следующий транш
8. Следующая группа (если есть)
```

**Ключевые API:**
- `useCreateProjectStepMutation()` - создание группы
- `useCreateTrancheMutation()` - создание транша
- `usePatchTrancheMutation()` - управление траншем
- `usePatchTrancheGroupStepMutation()` - управление группой

---

## ⚠️ Недостающие API

### Критичные для реализации:

1. **Shares API** - управление долями
   - `useCreateShareMutation()`
   - `usePatchShareMutation()`
   - `useFindAllSharesQuery()`

2. **Documents API** - подписание документов
   - `useSignDocumentMutation()`
   - `useGetDocumentByIdQuery()`

3. **Payments API** - управление платежами
   - `useMarkPaymentSentMutation()`
   - `useMarkPaymentReceivedMutation()`

4. **Participation API** - участие в проектах
   - `useParticipateInTrancheGroupMutation()`

---

## 📊 Статусы

### FundraisingStepStatus
- `NEW` → `IN_PROGRESS` → `COMPLETED`

### TrancheGroupStepStatus
- `NEW` → `IN_PROGRESS` → `COMPLETED`

### TrancheStatus
- `NEW` → `MONEY_COLLECTION` → `BUILDING_IN_PROGRESS` → 
- `BUILDING_COMPLETED` → `TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN` →
- `TRANCHE_AWAITS_SIGNING_ACT_BY_CUSTOMER` → `COMPLETED`

---

## 🔗 Интеграция в Store

```typescript
// configureStore.ts
import { 
  projectStepsApi,
  fundraisingStepsApi,
  trancheGroupStepsApi,
  tranchesApi,
  projectDocumentTemplatesApi
} from '@/clients/projects/steps';

// В reducer
[projectStepsApi.reducerPath]: projectStepsApi.reducer,
[fundraisingStepsApi.reducerPath]: fundraisingStepsApi.reducer,
[trancheGroupStepsApi.reducerPath]: trancheGroupStepsApi.reducer,
[tranchesApi.reducerPath]: tranchesApi.reducer,
[projectDocumentTemplatesApi.reducerPath]: projectDocumentTemplatesApi.reducer,

// В middleware
.concat(projectStepsApi.middleware)
.concat(fundraisingStepsApi.middleware)
.concat(trancheGroupStepsApi.middleware)
.concat(tranchesApi.middleware)
.concat(projectDocumentTemplatesApi.middleware)
```

---

**Дата:** 5 октября 2025
