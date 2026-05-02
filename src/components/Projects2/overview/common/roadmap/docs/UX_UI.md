# UX Design: Изменение логики прикрепления счетов

> **Дата:** 25 ноября 2025  
> **Статус:** Ready for Development

---

## Суть изменения

### Было:

`GlobalInvoiceManager` - счета загружались глобально на всю систему

### Стало:

Счета загружаются к каждому этапу:

- **Долевой проект** → счета к этапу FUNDRAISING
- **Траншевый проект** → счета к группе траншей TRANCHE_GROUP (не к каждому траншу!)

---

## Что делать

### 1. Удалить GlobalInvoiceManager

Убрать из `AdminRoadmapEditor.tsx`:

```tsx
<GlobalInvoiceManager projectId={projectId} />
```

### 2. Создать InvoiceTemplateUploader

Новый компонент на базе `TemplateUploader.tsx` с отличиями:

- `documentType: DocumentType.BILL` (вместо MAIN_DOCUMENT)
- Иконка: `Receipt` (вместо FileText)
- Цвет границы: `border-l-secondary` (вместо border-l-primary)
- Заголовок: "Шаблоны счетов"
- По умолчанию свернут: `defaultOpen={false}`

### 3. Добавить в этапы

**FundraisingStepTemplates:**

```tsx
<TemplateUploader {...} />  {/* Документы (ДДУ) */}
<InvoiceTemplateUploader {...} />  {/* НОВОЕ: Счета */}
```

**TrancheGroupTemplates:**

```tsx
<TemplateUploader {...} />  {/* Главный документ */}
<InvoiceTemplateUploader {...} />  {/* НОВОЕ: Счета */}
```

---

## Структура до/после

### Долевой проект - БЫЛО:

```
🌐 Глобальные счета (для всей системы) ← УДАЛИТЬ

📊 Этап 1: Сбор средств
  └─ 📄 Документы (ДДУ)
```

### Долевой проект - СТАЛО:

```
📊 Этап 1: Сбор средств
  ├─ 📄 Документы (ДДУ)
  └─ 🧾 Счета ← НОВОЕ
```

### Траншевый проект - БЫЛО:

```
🌐 Глобальные счета (для всей системы) ← УДАЛИТЬ

🏗️ Группа 1
  ├─ 📄 Главный документ
  └─ Транши
      └─ Транш 1
```

### Траншевый проект - СТАЛО:

```
🏗️ Группа 1
  ├─ 📄 Главный документ
  ├─ 🧾 Счета ← НОВОЕ (для всей группы, не для каждого транша!)
  └─ Транши
      └─ Транш 1
```

---

## Визуальный макет (Desktop)

### Долевой этап:

```
┌──────────────────────────────────────────┐
│ 📊 Этап 1: Сбор средств                  │
│ Целевая сумма: 10 000 000 ₽             │
│ [Редактировать] [Удалить]                │
├──────────────────────────────────────────┤
│                                          │
│ ┌────────────────────────────────────┐   │
│ │ 📄 Шаблоны документов (ДДУ)  [▼]  │   │
│ ├────────────────────────────────────┤   │
│ │ ✓ Физ. лицо: ddu.pdf               │   │
│ │ ✓ Юр. лицо: ddu_legal.pdf          │   │
│ │ [Загрузить новый]                  │   │
│ └────────────────────────────────────┘   │
│                                          │
│ ┌────────────────────────────────────┐   │
│ │ 🧾 Шаблоны счетов            [▼]  │   │ ← НОВОЕ
│ ├────────────────────────────────────┤   │
│ │ ✓ Физ. лицо: bill.pdf              │   │
│ │ ✓ Юр. лицо: bill_legal.pdf         │   │
│ │                                    │   │
│ │ 💡 Счета для оплаты доли в этом   │   │
│ │    этапе сбора средств             │   │
│ │                                    │   │
│ │ [Загрузить новый]                  │   │
│ └────────────────────────────────────┘   │
└──────────────────────────────────────────┘
```

### Траншевая группа:

```
┌──────────────────────────────────────────┐
│ 🏗️ Группа 1: Строительство               │
│ [Редактировать] [Удалить]                │
├──────────────────────────────────────────┤
│                                          │
│ ┌────────────────────────────────────┐   │
│ │ 📄 Главный документ          [▼]  │   │
│ ├────────────────────────────────────┤   │
│ │ ✓ Физ. лицо: contract.pdf          │   │
│ │ ✓ Юр. лицо: contract_legal.pdf     │   │
│ │ [Загрузить новый]                  │   │
│ └────────────────────────────────────┘   │
│                                          │
│ ┌────────────────────────────────────┐   │
│ │ 🧾 Шаблоны счетов            [▼]  │   │ ← НОВОЕ
│ ├────────────────────────────────────┤   │
│ │ ✓ Физ. лицо: bill.pdf              │   │
│ │ ✓ Юр. лицо: bill_legal.pdf         │   │
│ │                                    │   │
│ │ 💡 Счета для оплаты траншей в     │   │
│ │    этой группе                     │   │
│ │                                    │   │
│ │ [Загрузить новый]                  │   │
│ └────────────────────────────────────┘   │
│                                          │
│ 🏗️ Транши                                │
│ └─ Транш 1: Фундамент (5 000 000 ₽)     │
└──────────────────────────────────────────┘
```

---

## Компонент InvoiceTemplateUploader

### Props:

```typescript
interface InvoiceTemplateUploaderProps {
  stepId: string;
  projectId: string;
  stepType: ProjectStepType;
  templates: ProjectDocumentTemplateViewPreview[];
}
```

### Ключевые отличия от TemplateUploader:

| Параметр            | TemplateUploader          | InvoiceTemplateUploader       |
|---------------------|---------------------------|-------------------------------|
| documentType        | MAIN_DOCUMENT             | **BILL**                      |
| Иконка              | FileText (📄)             | **Receipt (🧾)**              |
| Цвет границы        | border-l-primary          | **border-l-secondary**        |
| Заголовок           | "Шаблоны документов"      | **"Шаблоны счетов"**          |
| Открыт по умолчанию | true                      | **false**                     |
| Описание            | "Для подписания договора" | **"Для оплаты доли/траншей"** |

### API запросы (аналогично TemplateUploader):

```typescript
// Получение шаблонов
useFindAllProjectDocumentTemplatesQuery({
  projectId,
  stepId,
  documentType: DocumentType.BILL,  // ← Отличие
  pageNum: 0,
  pageSize: 100
});

// Создание шаблона
useUpsertProjectDocumentTemplateMutation({
  fileId: uploadedFileId,
  documentType: DocumentType.BILL,  // ← Отличие
  stepType,
  projectId,
  stepId,
  participationType
});

// Удаление
useDeleteProjectDocumentTemplateMutation();
```

---

## Изменения в AdminRoadmapEditor.tsx

### 1. Удалить импорт:

```tsx
import { GlobalInvoiceManager } from './components/GlobalInvoiceManager';  // ← Удалить
```

### 2. Добавить импорт:

```tsx
import { InvoiceTemplateUploader } from './components/InvoiceTemplateUploader';  // ← Добавить
```

### 3. Удалить JSX:

```tsx
{/* Глобальные шаблоны счетов */}
<GlobalInvoiceManager projectId={projectId} />  {/* ← Удалить */}
```

### 4. Изменить FundraisingStepTemplates:

```tsx
const FundraisingStepTemplates: FC<{...}> = ({...}) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...templatesQuery}>
      {templatesData => (
        <div className="space-y-4">
          {/* Документы (ДДУ) */}
          <TemplateUploader
            stepId={stepId}
            projectId={projectId}
            stepType={stepType}
            templates={templatesData.data.filter(
              t => t.documentType === DocumentType.MAIN_DOCUMENT
            )}
          />
          
          {/* Счета - НОВОЕ */}
          <InvoiceTemplateUploader
            stepId={stepId}
            projectId={projectId}
            stepType={stepType}
            templates={templatesData.data.filter(
              t => t.documentType === DocumentType.BILL
            )}
          />
        </div>
      )}
    </QueryHandler>
  );
};
```

### 5. Изменить TrancheGroupTemplates аналогично:

```tsx
const TrancheGroupTemplates: FC<{...}> = ({...}) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <div className="space-y-4">
      <h3 className='text-lg font-semibold mb-3'>Главный документ группы</h3>
      
      <QueryHandler {...templatesQuery}>
        {templatesData => (
          <div className="space-y-4">
            {/* Главный документ */}
            <TemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(
                t => t.documentType === DocumentType.MAIN_DOCUMENT
              )}
            />
            
            {/* Счета - НОВОЕ */}
            <InvoiceTemplateUploader
              stepId={stepId}
              projectId={projectId}
              stepType={stepType}
              templates={templatesData.data.filter(
                t => t.documentType === DocumentType.BILL
              )}
            />
          </div>
        )}
      </QueryHandler>
    </div>
  );
};
```

---

## UI состояния

### Empty (нет счетов):

```
┌────────────────────────────────────┐
│ 🧾 Шаблоны счетов          [▼]    │
├────────────────────────────────────┤
│ ❌ Счета не загружены              │
│                                    │
│ Загрузите счета для физ. и юр.    │
│ лиц. Они нужны для оплаты.        │
│                                    │
│ [Тип] [Файл] [Загрузить]           │
└────────────────────────────────────┘
```

### Partial (1 из 2):

```
┌────────────────────────────────────┐
│ 🧾 Шаблоны счетов          [▼]    │
├────────────────────────────────────┤
│ ✓ Физ. лицо: bill.pdf [👁️] [🗑️]   │
│                                    │
│ ⚠️ Не хватает: Юр. лицо            │
│                                    │
│ [Тип] [Файл] [Загрузить]           │
└────────────────────────────────────┘
```

### Complete (оба загружены):

```
┌────────────────────────────────────┐
│ 🧾 Шаблоны счетов          [▼]    │
├────────────────────────────────────┤
│ ✅ Все счета загружены             │
│                                    │
│ ✓ Физ. лицо: bill.pdf              │
│   [👁️] [🗑️]                        │
│ ✓ Юр. лицо: bill_legal.pdf         │
│   [👁️] [🗑️]                        │
└────────────────────────────────────┘
```

---

## Чеклист реализации

### Этап 1: Удаление

- [ ] Убрать импорт `GlobalInvoiceManager`
- [ ] Удалить `<GlobalInvoiceManager projectId={projectId} />`

### Этап 2: Создание компонента

- [ ] Создать `InvoiceTemplateUploader.tsx`
- [ ] Скопировать структуру из `TemplateUploader.tsx`
- [ ] Изменить `documentType` на `BILL`
- [ ] Изменить иконку на `Receipt`
- [ ] Изменить `border-l-secondary`
- [ ] Заголовок "Шаблоны счетов"
- [ ] `defaultOpen={false}`

### Этап 3: Интеграция

- [ ] Добавить в `FundraisingStepTemplates`
- [ ] Добавить в `TrancheGroupTemplates`
- [ ] Добавить фильтрацию по `documentType`

### Этап 4: Тестирование

- [ ] Загрузка счетов для долевого этапа
- [ ] Загрузка счетов для траншевой группы
- [ ] Удаление счетов
- [ ] Проверка состояний (empty/partial/complete)
- [ ] Mobile версия (375px)

---

**Готов для разработки:** Да



