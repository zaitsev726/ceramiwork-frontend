# Investment Shares API Client

RTK Query API клиент для работы с инвестиционными долями и денежными переводами.

## 📁 Структура

```
src/clients/projects/shares/
├── investmentSharesApi.ts           # API для инвестиционных долей
├── moneyTransfersApi.ts             # API для денежных переводов
├── index.ts                         # Экспорты всех API и типов
└── dto/                             # TypeScript DTO
    ├── data/                        # Базовые данные и фильтры
    │   ├── InvestmentShareFilter.ts
    │   ├── InvestmentShareStatus.ts
    │   └── ParticipationType.ts
    ├── request/                     # Запросы
    │   ├── CreateInvestmentShareRequest.ts
    │   └── PatchInvestmentShareRequest.ts
    ├── response/                    # Ответы
    │   ├── InvestmentShareViewPreview.ts
    │   ├── InvestmentShareResponse.ts
    │   └── InvestmentSharesStatisticResponse.ts
    └── moneytransfer/               # DTO для денежных переводов
        ├── MoneyTransferStatus.ts
        ├── CreateMoneyTransferRequest.ts
        ├── PatchMoneyTransferRequest.ts
        └── MoneyTransferResponse.ts
```

## 🚀 Использование

### Инвестиционные доли

```typescript
import { 
  useFindAllInvestmentSharesQuery,
  useCreateInvestmentShareMutation,
  usePatchInvestmentShareMutation,
  useDeleteInvestmentShareMutation,
  useGetInvestmentShareStatisticsQuery,
  InvestmentShareStatus,
  ParticipationType 
} from '@/clients/projects/shares';

function InvestmentSharesComponent() {
  // Получение списка долей
  const { data: shares, isLoading } = useFindAllInvestmentSharesQuery({
    stepsIds: ['step-123'],
    pageNum: 0,
    pageSize: 10
  });

  // Создание новой доли
  const [createShare, { isLoading: isCreating }] = useCreateInvestmentShareMutation();

  // Обновление доли
  const [patchShare] = usePatchInvestmentShareMutation();

  // Удаление доли
  const [deleteShare] = useDeleteInvestmentShareMutation();

  // Статистика по этапу
  const { data: statistics } = useGetInvestmentShareStatisticsQuery('step-123');

  const handleCreateShare = async () => {
    await createShare({
      stepId: 'step-123',
      amount: 100000,
      participationType: ParticipationType.INDIVIDUAL
    });
  };

  const handleUpdateShareStatus = async (shareId: string) => {
    await patchShare({
      investmentShareId: shareId,
      request: {
        status: InvestmentShareStatus.IN_PROGRESS
      }
    });
  };

  return (
    <div>
      {shares?.data?.map(share => (
        <div key={share.id}>
          <p>Доля #{share.publicId}</p>
          <p>Сумма: {share.amount}</p>
          <p>Статус: {share.status}</p>
          <button onClick={() => handleUpdateShareStatus(share.id)}>
            Обновить статус
          </button>
          <button onClick={() => deleteShare(share.id)}>
            Удалить
          </button>
        </div>
      ))}
      
      <button onClick={handleCreateShare} disabled={isCreating}>
        Создать долю
      </button>
      
      {statistics && (
        <div>
          <p>Зарезервировано: {statistics.reservedInvestmentSharesAmount}</p>
          <p>Куплено: {statistics.purchaseInvestmentSharesAmount}</p>
        </div>
      )}
    </div>
  );
}
```

### Денежные переводы

```typescript
import {
  useFindAllMoneyTransfersQuery,
  usePatchMoneyTransferMutation,
  MoneyTransferStatus
} from '@/clients/projects/shares';

function MoneyTransfersComponent() {
  // Получение списка переводов
  const { data: transfers } = useFindAllMoneyTransfersQuery({
    stepId: 'step-123',
    pageNum: 0,
    pageSize: 10
  });

  // Обновление перевода
  const [patchTransfer] = usePatchMoneyTransferMutation();

  const handleUpdateStatus = async (transferId: string) => {
    await patchTransfer({
      moneyTransferId: transferId,
      request: {
        status: MoneyTransferStatus.MONEY_WAS_RECEIVED
      }
    });
  };

  return (
    <div>
      {transfers?.data?.map(transfer => (
        <div key={transfer.id}>
          <p>Участник: {transfer.participant.name}</p>
          <p>Статус: {transfer.status}</p>
          <button onClick={() => handleUpdateStatus(transfer.id)}>
            Подтвердить получение
          </button>
        </div>
      ))}
    </div>
  );
}
```

## 🔄 API Endpoints

### Investment Shares API

- `GET /api/v1/projects/steps/shares` - Получение списка долей
- `POST /api/v1/projects/steps/shares` - Создание доли
- `PATCH /api/v1/projects/steps/shares/{id}` - Обновление доли
- `DELETE /api/v1/projects/steps/shares/{id}` - Удаление доли
- `GET /api/v1/projects/steps/{stepId}/shares/statistics` - Статистика по долям

### Money Transfers API

- `GET /api/v1/projects/shares/money-transfers` - Получение списка переводов
- `PATCH /api/v1/projects/shares/money-transfers/{id}` - Обновление перевода

## 🏷️ Статусы

### InvestmentShareStatus
- `WAITING_FOR_SIGNATURE_BY_ADMIN` - Ожидает подписи администратора
- `WAITING_FOR_SIGNATURE_BY_CUSTOMER` - Ожидает подписи клиента
- `AWAITING_MONEY` - Ожидается перевод средств
- `IN_PROGRESS` - Доля в процессе
- `COMPLETED` - Доля завершена

### MoneyTransferStatus
- `NEW` - Новый перевод, деньги ещё не отправлены
- `MONEY_WAS_SENT` - Деньги отправлены
- `MONEY_WAS_RECEIVED` - Деньги получены

### ParticipationType
- `LEGAL` - Юридическое лицо
- `INDIVIDUAL` - Физическое лицо

## 🔧 Интеграция

Для интеграции с Redux store добавьте в `src/store/index.ts`:

```typescript
import { investmentSharesApi, moneyTransfersApi } from '@/clients/projects/shares';

// В reducers
[investmentSharesApi.reducerPath]: investmentSharesApi.reducer,
[moneyTransfersApi.reducerPath]: moneyTransfersApi.reducer,

// В middleware
.concat(investmentSharesApi.middleware)
.concat(moneyTransfersApi.middleware)
```