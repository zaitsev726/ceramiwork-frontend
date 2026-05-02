# 🗺️ Дорожная карта проекта - Маппинг API операций

> Документ описывает соответствие между действиями пользователей/администраторов и RTK Query методами API

**Дата создания:** 5 октября 2025  
**Версия:** 1.0

---

## 📋 Оглавление

1. [Долевые проекты (FUNDRAISING)](#долевые-проекты-fundraising)
2. [Траншевые проекты (TRANCHE_GROUP)](#траншевые-проекты-tranche_group)
3. [Общие операции](#общие-операции)

---

## 🎯 Долевые проекты (FUNDRAISING)

### 1️⃣ Создание этапа сбора средств

**Действие:** Администратор создает этап долевого сбора средств для проекта

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useCreateProjectStepMutation()

// Параметры
{
  projectId: string;
  request: {
    title: string;                          // Название этапа
    payload: {
      type: ProjectStepType.FUNDRAISING;    // Тип этапа
      amount: number;                       // Целевая сумма сбора
    }
  }
}

// Endpoint
POST /v1/projects/{projectId}/steps
```

**Результат:** Создается этап типа `FUNDRAISING` со статусом `NEW`

---

### 2️⃣ Загрузка шаблонов ДДУ

**Действие:** Администратор загружает шаблоны Договора Долевого Участия для физических и юридических лиц

**API операции:** ✍️ **ЗАПИСЬ** (2 операции)

#### 2.1. Для физического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;                           // ID загруженного файла
  projectId: string;                        // ID проекта
  stepId: string;                           // ID этапа FUNDRAISING
  stepType: ProjectStepType.FUNDRAISING;
  documentType: DocumentType.MAIN_DOCUMENT;
  participationType: ParticipationType.INDIVIDUAL;  // Физ. лицо
}

// Endpoint
POST /v1/projects/documents/templates
```

#### 2.2. Для юридического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;
  projectId: string;
  stepId: string;
  stepType: ProjectStepType.FUNDRAISING;
  documentType: DocumentType.MAIN_DOCUMENT;
  participationType: ParticipationType.LEGAL;       // Юр. лицо
}

// Endpoint
POST /v1/projects/documents/templates
```

---

### 3️⃣ Просмотр этапов проекта

**Действие:** Пользователь просматривает дорожную карту проекта

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useFindAllProjectStepsQuery()

// Параметры
{
  projectId: string;
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /v1/projects/steps?projectId={projectId}
```

**Результат:** Список всех этапов проекта с их статусами

---

### 4️⃣ Участие пользователя в долевом проекте

**Действие:** Пользователь указывает желаемую сумму доли и тип участника

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useCreateInvestmentShareMutation()

// Параметры
{
  stepId: string;              // ID этапа FUNDRAISING
  amount: number;              // Сумма доли
}

// Endpoint
POST /api/v1/projects/steps/shares
```

**Результат:** 
- Создается инвестиционная доля (`InvestmentShareResponse`)
- Доля связана с этапом сбора средств
- Инвалидируются теги: `InvestmentShares`, статистика этапа

---

### 5️⃣ Подписание документа ДДУ

**Действие:** Администратор загружает документ в ЭДО, затем оба участника подписывают его в системе ЭДО

**API операции:** ✍️ **ЗАПИСЬ** + 📖 **ЧТЕНИЕ**

#### 5.1. Загрузка документа в ЭДО администратором (первый подписант)

```typescript
// RTK Query Hook
useUploadFileIntoEDMSMutation()

// Параметры
{
  // Данные из UploadFileIntoEDMSRequest
  // (требует уточнения структуры)
}

// Endpoint
POST /v1/electronic-document-management-system/upload-document
```

**Результат:** Возвращается `DocumentInEDMSResponse` со ссылкой для подписания в ЭДО

#### 5.2. Получение ссылки для подписания

```typescript
// RTK Query Hook
useGetDocumentQuery()

// Параметры
fileId: string;  // ID документа

// Endpoint
GET /v1/documents/{fileId}
```

**Результат:** `DocumentViewPreview` с данными документа и ссылкой для ЭДО

#### 5.3. Подписание в ЭДО

**Процесс:**
1. Администратор переходит по ссылке из ответа API на загрузку документа в ЭДО и подписывает в ЭДО. Перед загрузкой документа нужно получить документ и проверить наличие в нем ссылки - если ссылкаесть, то загружать его не надо, и можно перейти по ней, если ссылки нет - надо загрузить документ, и перейти по ссылке из ответа.
2. Покупатель получает документ и переходит по той же ссылке и подписывает в ЭДО
3. Backend автоматически отслеживает статусы подписания в ЭДО
4. После подписания обоими участниками документ переходит в статус "Подписан"

**Результат:** Документ подписан, доля переходит к этапу оплаты

---

### 6️⃣ Этап перевода денег

**Действие:** Покупатель и администратор отмечают перевод денег

**API операции:** 📖 **ЧТЕНИЕ** + ✍️ **ЗАПИСЬ** (3 операции)

#### 6.1. Получение денежного перевода для доли

```typescript
// RTK Query Hook
useFindAllMoneyTransfersQuery()

// Параметры
{
  stepId: string;  // ⚠️ Несмотря на название, передается ID доли (shareId), а не ID этапа!
  projectParticipantId?: string;  // Опционально: фильтр по участнику
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /api/v1/projects/shares/money-transfers?stepId={shareId}
```

**Результат:** Список денежных переводов для данной доли. Для долевого проекта перевод один.

#### 6.2. Покупатель отмечает, что перевел деньги

```typescript
// RTK Query Hook
usePatchMoneyTransferMutation()

// Параметры
{
  moneyTransferId: string;  // ID денежного перевода
  request: {
    status: MoneyTransferStatus.MONEY_WAS_SENT;
  }
}

// Endpoint
PATCH /api/v1/projects/shares/money-transfers/{moneyTransferId}
```

**Результат:** Статус перевода обновлен на `MONEY_WAS_SENT`

#### 6.3. Администратор подтверждает получение

```typescript
// RTK Query Hook
usePatchMoneyTransferMutation()

// Параметры
{
  moneyTransferId: string;
  request: {
    status: MoneyTransferStatus.MONEY_WAS_RECEIVED;
  }
}

// Endpoint
PATCH /api/v1/projects/shares/money-transfers/{moneyTransferId}
```

**Результат:** Статус перевода обновлен на `MONEY_WAS_RECEIVED`, доля автоматически завершается

---

### 7️⃣ Автоматическое завершение доли и этапа сбора средств

**Действие:** После подтверждения получения денег доля автоматически завершается, а этап завершается при достижении целевой суммы

**API операция:** 🤖 **АВТОМАТИЧЕСКАЯ** (выполняется на backend)

#### 7.1. Завершение доли

После того, как администратор подтверждает получение денег (статус перевода `MONEY_WAS_RECEIVED`), backend автоматически завершает долю.

#### 7.2. Завершение этапа сбора средств

```typescript
// Backend автоматически обновляет статус этапа при достижении целевой суммы
// Frontend только читает обновленный статус

// RTK Query Hook для получения актуального статуса
useFindAllProjectStepsQuery()

// Параметры
{
  projectId: string;
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /v1/projects/steps?projectId={projectId}
```

**Результат:** 
- После подтверждения оплаты доля автоматически завершается
- При достижении целевой суммы сбора (завершении всех долей) backend автоматически переводит этап в статус `COMPLETED`
- Frontend получает обновленный статус через периодический опрос или при обновлении страницы

> ⚠️ **Примечание:** 
> - У доли нет этапов строительства - она завершается сразу после оплаты
> - Ручное завершение доли или этапа сбора средств не предусмотрено
> - Все завершения происходят исключительно автоматически на backend

---

## 🏗️ Траншевые проекты (TRANCHE_GROUP)

### 1️⃣ Создание траншевой группы

**Действие:** Администратор создает группу траншей

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useCreateProjectStepMutation()

// Параметры
{
  projectId: string;
  request: {
    title: string;                            // Название группы
    payload: {
      type: ProjectStepType.TRANCHE_GROUP;    // Тип этапа
    }
  }
}

// Endpoint
POST /v1/projects/{projectId}/steps
```

**Результат:** Создается группа траншей со статусом `NEW`

---

### 2️⃣ Загрузка шаблонов главного документа для группы

**Действие:** Администратор загружает 2 шаблона главного документа (для физ. и юр. лиц)

**API операции:** ✍️ **ЗАПИСЬ** (2 операции)

#### 2.1. Шаблон для физического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;                             // ID загруженного файла
  stepId: string;                             // ID траншевой группы
  stepType: ProjectStepType.TRANCHE_GROUP;
  documentType: DocumentType.MAIN_DOCUMENT;
  participationType: ParticipationType.INDIVIDUAL;
}

// Endpoint
POST /v1/projects/documents/templates
```

#### 2.2. Шаблон для юридического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;
  stepId: string;
  stepType: ProjectStepType.TRANCHE_GROUP;
  documentType: DocumentType.MAIN_DOCUMENT;
  participationType: ParticipationType.LEGAL;
}

// Endpoint
POST /v1/projects/documents/templates
```

---

### 3️⃣ Создание транша в группе

**Действие:** Администратор добавляет транш в группу

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useCreateTrancheMutation()

// Параметры
{
  stepId: string;              // ID траншевой группы
  request: {
    title: string;             // Название транша (например, "Первый этаж")
    amount: number;            // Сумма транша
  }
}

// Endpoint
POST /v1/projects/steps/TRANCHE_GROUP/{stepId}/tranches
```

**Результат:** Создается транш со статусом `NEW`

---

### 4️⃣ Загрузка шаблонов акта для транша

**Действие:** Администратор загружает 2 шаблона акта приема-передачи (для физ. и юр. лиц) **для каждого транша в группе
**

**API операции:** ✍️ **ЗАПИСЬ** (2 операции × количество траншей)

> ✅ **РЕАЛИЗОВАНО:** Для актов используется отдельный тип документа `DocumentType.ACT`.
>
> ⚠️ **ВАЖНО:** Шаблоны актов загружаются **для каждого транша отдельно**, а не для группы в целом. Каждый транш имеет
> свой набор актов (для физ. и юр. лиц).

#### 4.1. Шаблон акта для физического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;                             // ID загруженного файла
  projectId: string;                          // ID проекта
  stepId: string;                             // ID траншевой группы
  trancheId: string;                          // ID конкретного транша (ОБЯЗАТЕЛЬНО!)
  stepType: ProjectStepType.TRANCHE_GROUP;
  documentType: DocumentType.ACT;             // Тип документа - акт
  participationType: ParticipationType.INDIVIDUAL;
}

// Endpoint
POST /v1/projects/documents/templates
```

#### 4.2. Шаблон акта для юридического лица

```typescript
// RTK Query Hook
useUpsertProjectDocumentTemplateMutation()

// Параметры
{
  fileId: string;
  projectId: string;
  stepId: string;
  trancheId: string;                          // ID конкретного транша (ОБЯЗАТЕЛЬНО!)
  stepType: ProjectStepType.TRANCHE_GROUP;
  documentType: DocumentType.ACT;             // Тип документа - акт
  participationType: ParticipationType.LEGAL;
}

// Endpoint
POST /v1/projects/documents/templates
```

---

### 5️⃣ Просмотр траншей группы

**Действие:** Просмотр списка траншей в группе

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useFindAllTranchesQuery()

// Параметры
{
  trancheGroupStepId: string;   // ID траншевой группы
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /v1/projects/steps/TRANCHE_GROUP/tranches?trancheGroupStepId={stepId}
```

**Результат:** Список траншей группы, упорядоченных по дате создания

---

### 6️⃣ Участие покупателя в траншевом проекте

**Действие:** Покупатель "покупает" траншевый проект (участвует в первой группе)

**API операция:** ✍️ **ЗАПИСЬ**

> ⚠️ **Примечание:** У траншевого проекта только один покупатель. Сумма участия не указывается (передается `null`), так как она определяется траншами.

```typescript
// RTK Query Hook
useCreateInvestmentShareMutation()

// Параметры
{
  stepId: string;              // ID первой траншевой группы
  amount: null;                // ⚠️ Для траншевого проекта сумма = null (определяется траншами)
}

// Endpoint
POST /api/v1/projects/steps/shares
```

**Результат:** 
- Создается инвестиционная доля (`InvestmentShareResponse`), связанная с траншевой группой
- Сумма доли не фиксирована, определяется суммой траншей
- Формируется основной документ на основе шаблона группы
- Инвалидируются теги: `InvestmentShares`, статистика этапа

---

### 7️⃣ Подписание основного документа группы

**Действие:** Администратор загружает документ в ЭДО, затем оба участника подписывают его в системе ЭДО

**API операции:** ✍️ **ЗАПИСЬ** + 📖 **ЧТЕНИЕ**

#### 7.1. Загрузка документа в ЭДО администратором (первый подписант)

```typescript
// RTK Query Hook
useUploadFileIntoEDMSMutation()

// Параметры
{
  // Данные из UploadFileIntoEDMSRequest
  // (требует уточнения структуры)
}

// Endpoint
POST /v1/electronic-document-management-system/upload-document
```

**Результат:** Возвращается `DocumentInEDMSResponse` со ссылкой для подписания в ЭДО

#### 7.2. Получение ссылки для подписания

```typescript
// RTK Query Hook
useGetDocumentQuery()

// Параметры
fileId: string;  // ID документа

// Endpoint
GET /v1/documents/{fileId}
```

**Результат:** `DocumentViewPreview` с данными документа и ссылкой для ЭДО

#### 7.3. Подписание в ЭДО

**Процесс:**
1. Администратор переходит по ссылке из ответа API на загрузку документа в ЭДО и подписывает в ЭДО. Перед загрузкой документа нужно получить документ и проверить наличие в нем ссылки - если ссылкаесть, то загружать его не надо, и можно перейти по ней, если ссылки нет - надо загрузить документ, и перейти по ссылке из ответа.
2. Покупатель получает документ и переходит по той же ссылке и подписывает в ЭДО
3. Backend автоматически отслеживает статусы подписания в ЭДО
4. После подписания обоими участниками документ переходит в статус "Подписан"

**Результат:** 
- Документ подписан
- Первый транш группы автоматически переходит в статус `MONEY_COLLECTION`
- Создается этап перевода денег для первого транша

---

### 8️⃣ Оплата транша

**Действие:** Покупатель и администратор отмечают перевод денег за транш

**API операции:** 📖 **ЧТЕНИЕ** + ✍️ **ЗАПИСЬ** (3 операции)

#### 8.1. Получение денежного перевода для транша

```typescript
// RTK Query Hook
useFindAllMoneyTransfersQuery()

// Параметры
{
  stepId: string;  // ⚠️ Несмотря на название, передается ID доли (shareId), а не ID группы!
  projectParticipantId?: string;
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /api/v1/projects/shares/money-transfers?stepId={shareId}
```

**Результат:** Список денежных переводов для данной доли. В траншевом проекте у доли несколько переводов (по одному на каждый транш). Необходимо найти перевод, связанный с текущим траншем.

#### 8.2. Покупатель отмечает отправку денег

```typescript
// RTK Query Hook
usePatchMoneyTransferMutation()

// Параметры
{
  moneyTransferId: string;  // ID денежного перевода для данного транша
  request: {
    status: MoneyTransferStatus.MONEY_WAS_SENT;
  }
}

// Endpoint
PATCH /api/v1/projects/shares/money-transfers/{moneyTransferId}
```

**Результат:** Статус перевода обновлен на `MONEY_WAS_SENT`

#### 8.3. Администратор подтверждает получение

```typescript
// RTK Query Hook
usePatchMoneyTransferMutation()

// Параметры
{
  moneyTransferId: string;
  request: {
    status: MoneyTransferStatus.MONEY_WAS_RECEIVED;
  }
}

// Endpoint
PATCH /api/v1/projects/shares/money-transfers/{moneyTransferId}
```

**Результат:** Статус перевода обновлен на `MONEY_WAS_RECEIVED`, транш автоматически переходит в статус `BUILDING_IN_PROGRESS`

---

### 9️⃣ Управление строительством транша

**Действие:** Администратор переводит транш из процесса строительства в ожидание подписания акта

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
usePatchTrancheMutation()

// Параметры
{
  trancheId: string;
  request: {
    status: TrancheStatus.TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN;  // Ожидание подписания акта
  }
}

// Endpoint
PATCH /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}
```

**Следующий шаг (автоматически):**

- Backend автоматически создает акт приема-передачи на основе шаблона
- Акт создается со статусом `ACT_AWAITS_SIGNING_ACT_BY_ADMIN`

---

### 🔟 Просмотр актов приема-передачи

**Действие:** Получение списка актов для траншей

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useFindAllActsQuery()

// Параметры
{
  tranchesIds?: string[];  // Фильтр по траншам (опционально)
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /v1/projects/shares/acts
```

**Результат:** `PageResponse<ActViewPreview>` - список актов с документами и статусами

**Структура ActViewPreview:**

```typescript
interface ActViewPreview {
  trancheId: string;        // ID транша
  status: ActStatus;        // Статус акта
  document: DocumentPreview; // Документ акта с участниками и файлом
}
```

**Возможные статусы акта (ActStatus):**

- `ACT_AWAITS_SIGNING_ACT_BY_ADMIN` - Ожидает подписания администратором
- `ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER` - Ожидает подписания покупателем
- `COMPLETED` - Завершен (подписан обеими сторонами)

---

### 1️⃣1️⃣ Подписание акта приема-передачи

**Действие:** Администратор загружает акт в ЭДО, затем оба участника подписывают его в системе ЭДО

**API операции:** ✍️ **ЗАПИСЬ** + 📖 **ЧТЕНИЕ**

#### 11.1. Получение акта для транша

```typescript
// RTK Query Hook
useFindAllActsQuery()

// Параметры
{
  tranchesIds: [trancheId],  // Фильтр по конкретному траншу
  pageNum: 0,
  pageSize: 1
}

// Endpoint
GET /v1/projects/shares/acts?tranchesIds={trancheId}
```

**Результат:** Получаем акт со статусом и документом для подписания

#### 11.2. Загрузка акта в ЭДО администратором (первый подписант)

```typescript
// RTK Query Hook
useUploadFileIntoEDMSMutation()

// Параметры
{
  // Данные из UploadFileIntoEDMSRequest
  // Используем fileId из act.document.fileId
}

// Endpoint
POST /v1/electronic-document-management-system/upload-document
```

**Результат:** Возвращается `DocumentInEDMSResponse` со ссылкой для подписания в ЭДО

#### 11.3. Получение ссылки для подписания акта

```typescript
// RTK Query Hook
useGetDocumentQuery()

// Параметры
fileId: string;  // ID документа акта (act.document.fileId)

// Endpoint
GET /v1/documents/{fileId}
```

**Результат:** `DocumentViewPreview` с данными акта и ссылкой для ЭДО

#### 11.4. Подписание в ЭДО

**Процесс:**

1. Администратор переходит по ссылке из ответа API и подписывает акт в ЭДО
    - Перед загрузкой проверяем `act.document` на наличие ссылки ЭДО
    - Если ссылка есть - переходим по ней
    - Если ссылки нет - загружаем документ через `useUploadFileIntoEDMSMutation()` и используем ссылку из ответа
2. После подписания администратором акт автоматически переходит в статус `ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER`
3. Покупатель получает акт через `useFindAllActsQuery()` и переходит по ссылке ЭДО для подписания
4. Backend автоматически отслеживает статусы подписания в ЭДО
5. После подписания обоими участниками акт переходит в статус `COMPLETED`

**Результат:** 

- Акт подписан обеими сторонами (статус `COMPLETED`)
- Транш автоматически переходит в статус `COMPLETED`
- Запускается следующий транш в группе (если есть)

---

### 1️⃣2️⃣ Автоматический переход к следующему траншу

**Действие:** Система автоматически активирует следующий транш после завершения предыдущего

**API операция:** 🤖 **АВТОМАТИЧЕСКАЯ** (выполняется на backend)

```typescript
// Frontend только получает обновленные данные

// Чтение актуального статуса траншей
useFindAllTranchesQuery()

// Параметры
{
  trancheGroupStepId: string;
}

// Чтение актов для нового транша
useFindAllActsQuery()

// Параметры
{
  tranchesIds: [nextTrancheId];
}
```

**Результат:**
- Следующий транш переходит в `MONEY_COLLECTION`
- Создается новый счет на оплату (money transfer)
- Цикл повторяется с шага 8 (оплата транша)

---

### 1️⃣3️⃣ Завершение траншевой группы

### 1️⃣2️⃣ Завершение траншевой группы

**Действие:** Автоматическое завершение группы после завершения всех траншей

**API операция:** 🤖 **АВТОМАТИЧЕСКАЯ** (backend)

```typescript
// RTK Query Hook (только для чтения/ручного управления админом)
usePatchTrancheGroupStepMutation()

// Параметры (для ручного управления)
{
  stepId: string;
  request: {
    status: TrancheGroupStepStatus.COMPLETED;
  }
}

// Endpoint
PATCH /v1/projects/steps/TRANCHE_GROUP/{stepId}
```

**Результат:** 
- Группа переходит в `COMPLETED`
- Запускается следующая группа (если есть)
- Для следующей группы создается новая доля с новым основным документом

---

### 1️⃣3️⃣ Завершение траншевого проекта

**Действие:** Завершение всех траншевых групп

**API операция:** 📖 **ЧТЕНИЕ** (проверка статуса)

```typescript
// Проверка статуса всех групп
useFindAllProjectStepsQuery()

// Параметры
{
  projectId: string;
}
```

**Результат:** Когда все группы в статусе `COMPLETED` - проект завершен

---

## 🔧 Общие операции

### Просмотр шаблонов документов

**Действие:** Получение списка шаблонов документов для этапа/проекта

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useFindAllProjectDocumentTemplatesQuery()

// Параметры
{
  projectId?: string;
  stepId?: string;
  pageNum?: number;
  pageSize?: number;
}

// Endpoint
GET /v1/projects/documents/templates
```

---

### Удаление шаблона документа

**Действие:** Администратор удаляет шаблон

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useDeleteProjectDocumentTemplateMutation()

// Параметры
fileId: string;

// Endpoint
DELETE /v1/projects/documents/templates/{fileId}
```

---

### Получение типов документов

**Действие:** Получение списка возможных типов документов

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useGetPossibleTemplateTypesQuery()

// Endpoint
GET /v1/projects/documents/templates/types
```

**Результат:** `[DocumentType.MAIN_DOCUMENT]`

---

### Получение типов участников

**Действие:** Получение списка возможных типов участников

**API операция:** 📖 **ЧТЕНИЕ**

```typescript
// RTK Query Hook
useGetPossibleParticipantsTypesQuery()

// Endpoint
GET /v1/projects/documents/templates/participants
```

**Результат:** `[ParticipationType.INDIVIDUAL, ParticipationType.LEGAL]`

---

### Удаление этапа проекта

**Действие:** Администратор удаляет этап

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useDeleteProjectStepMutation()

// Параметры
stepId: string;

// Endpoint
DELETE /v1/projects/steps/{stepId}
```

---

### Удаление транша

**Действие:** Администратор удаляет транш из группы

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
useDeleteTrancheMutation()

// Параметры
trancheId: string;

// Endpoint
DELETE /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}
```

---

### Обновление транша

**Действие:** Администратор изменяет данные транша

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
usePatchTrancheMutation()

// Параметры
{
  trancheId: string;
  request: {
    title?: string;
    amount?: number;
    status?: TrancheStatus;
  }
}

// Endpoint
PATCH /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}
```

---

### Обновление этапа сбора средств

**Действие:** Администратор изменяет параметры этапа

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
usePatchFundraisingStepMutation()

// Параметры
{
  stepId: string;
  request: {
    title?: string;
    amount?: number;
    status?: FundraisingStepStatus;
  }
}

// Endpoint
PATCH /v1/projects/steps/FUNDRAISING/{stepId}
```

---

### Обновление траншевой группы

**Действие:** Администратор изменяет параметры группы

**API операция:** ✍️ **ЗАПИСЬ**

```typescript
// RTK Query Hook
usePatchTrancheGroupStepMutation()

// Параметры
{
  stepId: string;
  request: {
    title?: string;
    status?: TrancheGroupStepStatus;
  }
}

// Endpoint
PATCH /v1/projects/steps/TRANCHE_GROUP/{stepId}
```

---

## 📊 Итоговая сводка операций

### ✅ Реализованные API (доступны в RTK Query)

| API Hook                                   | Тип       | Endpoint                                                          | Описание                     |
|--------------------------------------------|-----------|-------------------------------------------------------------------|------------------------------|
| `useFindAllProjectStepsQuery`              | 📖 Чтение | `GET /v1/projects/steps`                                          | Список этапов проекта        |
| `useCreateProjectStepMutation`             | ✍️ Запись | `POST /v1/projects/{projectId}/steps`                             | Создание этапа               |
| `useDeleteProjectStepMutation`             | ✍️ Запись | `DELETE /v1/projects/steps/{stepId}`                              | Удаление этапа               |
| `usePatchFundraisingStepMutation`          | ✍️ Запись | `PATCH /v1/projects/steps/FUNDRAISING/{stepId}`                   | Обновление этапа сбора       |
| `usePatchTrancheGroupStepMutation`         | ✍️ Запись | `PATCH /v1/projects/steps/TRANCHE_GROUP/{stepId}`                 | Обновление группы траншей    |
| `useFindAllTranchesQuery`                  | 📖 Чтение | `GET /v1/projects/steps/TRANCHE_GROUP/tranches`                   | Список траншей               |
| `useCreateTrancheMutation`                 | ✍️ Запись | `POST /v1/projects/steps/TRANCHE_GROUP/{stepId}/tranches`         | Создание транша              |
| `usePatchTrancheMutation`                  | ✍️ Запись | `PATCH /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}`     | Обновление транша            |
| `useDeleteTrancheMutation`                 | ✍️ Запись | `DELETE /v1/projects/steps/TRANCHE_GROUP/tranches/{trancheId}`    | Удаление транша              |
| `useFindAllProjectDocumentTemplatesQuery`  | 📖 Чтение | `GET /v1/projects/documents/templates`                            | Список шаблонов              |
| `useUpsertProjectDocumentTemplateMutation` | ✍️ Запись | `POST /v1/projects/documents/templates`                           | Создание/обновление шаблона  |
| `useDeleteProjectDocumentTemplateMutation` | ✍️ Запись | `DELETE /v1/projects/documents/templates/{fileId}`                | Удаление шаблона             |
| `useGetPossibleTemplateTypesQuery`         | 📖 Чтение | `GET /v1/projects/documents/templates/types`                      | Типы документов              |
| `useGetPossibleParticipantsTypesQuery`     | 📖 Чтение | `GET /v1/projects/documents/templates/participants`               | Типы участников              |
| `useUploadFileIntoEDMSMutation`            | ✍️ Запись | `POST /v1/electronic-document-management-system/upload-document`  | Загрузка документа в ЭДО     |
| `useGetDocumentQuery`                      | 📖 Чтение | `GET /v1/documents/{fileId}`                                      | Получение документа          |
| `useFindAllMoneyTransfersQuery`            | 📖 Чтение | `GET /api/v1/projects/shares/money-transfers`                     | Список денежных переводов    |
| `usePatchMoneyTransferMutation`            | ✍️ Запись | `PATCH /api/v1/projects/shares/money-transfers/{moneyTransferId}` | Обновление статуса перевода  |
| `useCreateInvestmentShareMutation`         | ✍️ Запись | `POST /api/v1/projects/steps/shares`                              | Создание инвестиционной доли |
| `useFindAllInvestmentSharesQuery`          | 📖 Чтение | `GET /api/v1/projects/steps/shares`                               | Список инвестиционных долей  |
| `useDeleteInvestmentShareMutation`         | ✍️ Запись | `DELETE /api/v1/projects/steps/shares/{investmentShareId}`        | Удаление инвестиционной доли |
| `useGetInvestmentShareStatisticsQuery`     | 📖 Чтение | `GET /api/v1/projects/steps/{stepId}/shares/statistics`           | Статистика по долям этапа    |
| `useFindAllActsQuery`                      | 📖 Чтение | `GET /v1/projects/shares/acts`                                    | Список актов приема-передачи |

---

### ⚠️ Недостающие API (требуют реализации/уточнения)

Все основные API для работы с дорожной картой реализованы. Потенциальные улучшения:

#### 1. Массовые операции с траншами

Возможность создавать несколько траншей одновременно:

```typescript
// Предполагаемый API
useCreateMultipleTranchesMutation()

// Параметры
{
  stepId: string;
  tranches: Array<{
    title: string;
    amount: number;
  }>;
}
```

#### 2. Получение акта по ID транша напрямую

Упрощенный метод для получения акта конкретного транша:

```typescript
// Предполагаемый API
useGetActByTrancheIdQuery()

// Параметры
trancheId: string;

// Возвращает ActViewPreview | null
```

> 💡 **Примечание:** Текущий `useFindAllActsQuery` с фильтром `tranchesIds: [trancheId]` решает эту задачу, но отдельный
> endpoint был бы удобнее.

---

## 🎯 Следующие шаги реализации

### Этап 1: Базовая функциональность ✅ ЗАВЕРШЕН

- [x] Создание/редактирование этапов
- [x] Работа с траншами
- [x] Шаблоны документов (включая акты)
- [x] Денежные переводы
- [x] Инвестиционные доли
- [x] Просмотр актов приема-передачи

### Этап 2: Создание UI компонентов
- [ ] Компонент дорожной карты для долевых проектов
- [ ] Компонент дорожной карты для траншевых проектов
    - [ ] Просмотр актов приема-передачи
    - [ ] Подписание актов через ЭДО
- [ ] Компоненты для подписания документов (ДДУ)
- [ ] Компоненты для управления денежными переводами
- [ ] Индикаторы статусов актов (ожидает админа/покупателя/завершен)

### Этап 3: Тестирование
- [ ] Тестирование полного flow для долевых проектов
- [ ] Тестирование полного flow для траншевых проектов
    - [ ] Проверка создания актов при завершении строительства
    - [ ] Проверка подписания актов
    - [ ] Проверка автоматического перехода к следующему траншу

### Этап 4: Интеграция и оптимизация

- [ ] Интеграция всех компонентов в единый UI дорожной карты
- [ ] Оптимизация запросов (кеширование, инвалидация)
- [ ] Добавление real-time обновлений статусов (опционально)

---

## 📝 Примечания

1. **Автоматические операции:** Многие операции выполняются автоматически на backend при изменении статусов. Frontend только отображает актуальное состояние.

2. **Порядок траншей:** Траншы упорядочены по дате создания. Это важно для определения последовательности их выполнения.

3. **Единственный покупатель:** В траншевых проектах может быть только один покупатель на весь проект.

4. **Типы документов:**
    - `MAIN_DOCUMENT` - основной договор (ДДУ для долевых, главный документ для траншевых)
    - `ACT` - акт приема-передачи для траншевых проектов (загружается для каждого транша отдельно)
    - `BILL` - счет на оплату

5. **Шаблоны актов для траншевых проектов:**
    - Каждый транш имеет свой набор шаблонов актов
    - Для каждого транша загружается 2 шаблона: для физ. лица и для юр. лица
    - При загрузке шаблона обязательно указывается `trancheId`
    - Если в группе 3 транша, администратор загружает 6 шаблонов актов (2 × 3)

6. **Статусная модель траншей:**
    - `NEW` → `MONEY_COLLECTION` → `BUILDING_IN_PROGRESS` → `BUILDING_COMPLETED` → `AWAITING_ACCEPTANCE` → `COMPLETED`

6. **Статусная модель актов:**
    - `ACT_AWAITS_SIGNING_ACT_BY_ADMIN` → `ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER` → `COMPLETED`

6. **Статусная модель траншей:**
    - `NEW` → `MONEY_COLLECTION` → `BUILDING_IN_PROGRESS` → `BUILDING_COMPLETED` → `AWAITING_ACCEPTANCE` → `COMPLETED`

7. **Статусная модель актов:**
    - `ACT_AWAITS_SIGNING_ACT_BY_ADMIN` → `ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER` → `COMPLETED`

8. **Автоматическое создание актов:** При переводе транша в статус `TRANCHE_AWAITS_SIGNING_ACT_BY_ADMIN`, backend
   автоматически:
    - Создает акт приема-передачи на основе шаблона для данного транша
    - Устанавливает статус акта `ACT_AWAITS_SIGNING_ACT_BY_ADMIN`

9. **Workflow подписания актов:**
    - Администратор загружает акт в ЭДО и подписывает первым
    - Акт переходит в статус `ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER`
    - Покупатель подписывает акт в ЭДО
    - Акт переходит в статус `COMPLETED`
    - Транш автоматически завершается (`COMPLETED`)

---

**Дата последнего обновления:** 7 октября 2025  
**Версия:** 2.0 - Добавлена информация о работе с актами приема-передачи

**Конец документа**

