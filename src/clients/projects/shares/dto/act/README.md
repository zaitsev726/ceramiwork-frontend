# Acts API - API для работы с актами приема-передачи

## 📋 Описание

API для работы с актами приема-передачи по инвестиционным долям этапов проектов. Акты создаются автоматически при
определенных событиях в системе и требуют подписания администратором и покупателем.

## 🔧 Установка

API уже интегрирован в Redux store. Импортируйте хуки из `@/clients/projects/shares`:

```typescript
import { useFindAllActsQuery, ActStatus, ActsFilter } from '@/clients/projects/shares';
```

## 📊 Endpoints

### 1. Получить список актов

**Query**: `useFindAllActsQuery`

```typescript
const { data, isLoading, error } = useFindAllActsQuery({
  tranchesIds: ['uuid1', 'uuid2'],
  pageNum: 0,
  pageSize: 10
});
```

**Параметры фильтра** (`ActsFilter`):

- `tranchesIds?: string[]` - Идентификаторы траншей для фильтрации
- `pageNum?: number` - Номер страницы (по умолчанию 0)
- `pageSize?: number` - Размер страницы (по умолчанию 10)

**Ответ**: `PageResponse<ActViewPreview>`

## 📄 Типы данных

### ActViewPreview

Полная информация об акте с документом:

```typescript
interface ActViewPreview {
  /** Идентификатор транша */
  trancheId: string;
  
  /** Статус акта */
  status: ActStatus;
  
  /** Документ акта */
  document: DocumentPreview;
}
```

### ActPreview

Краткая информация об акте:

```typescript
interface ActPreview {
  /** Идентификатор файла акта */
  fileId: string;
  
  /** Статус акта */
  status: ActStatus;
  
  /** Идентификатор транша */
  trancheId: string;
}
```

### ActStatus (Enum)

Статусы акта приема-передачи:

```typescript
enum ActStatus {
  /** Акт приема создан и ожидает подписания администратором */
  ACT_AWAITS_SIGNING_ACT_BY_ADMIN = 'ACT_AWAITS_SIGNING_ACT_BY_ADMIN',
  
  /** Ожидается подписание акта приема-передачи покупателем */
  ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER = 'ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER',
  
  /** Завершен */
  COMPLETED = 'COMPLETED',
}
```

## 💡 Примеры использования

### Пример 1: Список всех актов для траншей проекта

```typescript
import { FC } from 'react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { useFindAllActsQuery, ActStatus } from '@/clients/projects/shares';

export const TrancheActs: FC<{ tranchesIds: string[] }> = ({ tranchesIds }) => {
  const query = useWrappedRTKQuery(
    useFindAllActsQuery({
      tranchesIds,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...query}>
      {(data) => (
        <div className="space-y-4">
          <h2 className="text-2xl font-bold">Акты приема-передачи</h2>
          
          {data.data.map((act) => (
            <div key={act.trancheId} className="border rounded-lg p-4">
              <p>Транш: {act.trancheId}</p>
              <p>Статус: {getActStatusLabel(act.status)}</p>
              <p>Документ: {act.document.publicId}</p>
            </div>
          ))}
        </div>
      )}
    </QueryHandler>
  );
};

function getActStatusLabel(status: ActStatus): string {
  switch (status) {
    case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_ADMIN:
      return 'Ожидает подписания администратором';
    case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER:
      return 'Ожидает подписания покупателем';
    case ActStatus.COMPLETED:
      return 'Завершен';
  }
}
```

### Пример 2: Фильтрация по конкретным траншам с пагинацией

```typescript
import { FC, useState } from 'react';
import { useFindAllActsQuery } from '@/clients/projects/shares';

export const PaginatedActs: FC<{ tranchesIds: string[] }> = ({ tranchesIds }) => {
  const [page, setPage] = useState(0);
  
  const { data, isLoading } = useFindAllActsQuery({
    tranchesIds,
    pageNum: page,
    pageSize: 20
  });

  if (isLoading) return <div>Загрузка...</div>;

  return (
    <div>
      {data?.data.map((act) => (
        <ActCard key={act.trancheId} act={act} />
      ))}
      
      <div className="flex gap-2 mt-4">
        <button 
          onClick={() => setPage(p => Math.max(0, p - 1))}
          disabled={page === 0}
        >
          Назад
        </button>
        
        <span>Страница {page + 1} из {data?.totalPages}</span>
        
        <button 
          onClick={() => setPage(p => p + 1)}
          disabled={page >= (data?.totalPages ?? 0) - 1}
        >
          Вперед
        </button>
      </div>
    </div>
  );
};
```

### Пример 3: Отображение акта с возможностью скачивания документа

```typescript
import { FC } from 'react';
import { ActViewPreview, ActStatus } from '@/clients/projects/shares';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FileText, CheckCircle2, Clock } from 'lucide-react';

export const ActCard: FC<{ act: ActViewPreview }> = ({ act }) => {
  const getStatusBadge = (status: ActStatus) => {
    switch (status) {
      case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_ADMIN:
        return <Badge variant="outline" className="gap-1">
          <Clock className="h-3 w-3" />
          Ожидает админа
        </Badge>;
      case ActStatus.ACT_AWAITS_SIGNING_ACT_BY_CUSTOMER:
        return <Badge variant="secondary" className="gap-1">
          <Clock className="h-3 w-3" />
          Ожидает покупателя
        </Badge>;
      case ActStatus.COMPLETED:
        return <Badge variant="default" className="gap-1">
          <CheckCircle2 className="h-3 w-3" />
          Завершен
        </Badge>;
    }
  };

  return (
    <Card className="shadow-lg hover:shadow-xl transition-all duration-300">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <FileText className="h-5 w-5 text-primary" />
          Акт приема-передачи #{act.document.publicId}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Статус</span>
          {getStatusBadge(act.status)}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Дата создания</span>
          <span className="text-sm font-medium">
            {new Date(act.document.timeGenerated).toLocaleDateString('ru-RU')}
          </span>
        </div>
        
        <FilePreviewButton
          fileId={act.document.fileId}
          fileName={`${act.document.fileNameData.name}.${act.document.fileNameData.extension}`}
          variant="outline"
          className="w-full"
        >
          <FileText className="h-4 w-4 mr-2" />
          Просмотреть документ
        </FilePreviewButton>
      </CardContent>
    </Card>
  );
};
```

## 🔄 Кеширование

API использует RTK Query теги для автоматической инвалидации кеша:

- **`Acts`** - тег для всех списков актов
- **`{ type: 'Acts', id: trancheId }`** - тег для актов конкретного транша
- **`{ type: 'Act', id: trancheId }`** - тег для конкретного акта

При создании/обновлении акта (через события на backend) эти теги автоматически инвалидируются, и данные перезагружаются.

## 🎯 Интеграция с другими модулями

### Связь с траншами

```typescript
import { useFindAllTranchesQuery } from '@/clients/projects/steps';
import { useFindAllActsQuery } from '@/clients/projects/shares';

// Получаем траншы
const { data: tranches } = useFindAllTranchesQuery({ stepId });

// Получаем акты для этих траншей
const tranchesIds = tranches?.data.map(t => t.id) ?? [];
const { data: acts } = useFindAllActsQuery({ tranchesIds });
```

### Связь с документами

```typescript
import { DocumentPreview } from '@/clients/documentmanagement/root/dto/DocumentPreview';

// ActViewPreview содержит полную информацию о документе
const act: ActViewPreview = {...};
const document: DocumentPreview = act.document;

// Можно работать с участниками документа
const participants = document.participants;
```

## 📝 Примечания

1. **Автоматическое создание**: Акты создаются автоматически при определенных событиях в системе (подписание документов,
   изменение статуса транша)
2. **Workflow подписания**: Сначала подписывает администратор, затем покупатель
3. **Только для чтения**: Текущий API предоставляет только операцию чтения. Создание и обновление происходит через
   события на backend
4. **Пагинация**: Всегда используйте пагинацию при работе с большим количеством траншей

## 🔗 Связанные API

- **Investment Shares API** - для работы с инвестиционными долями
- **Tranches API** - для работы с траншами
- **Documents API** - для работы с документами
- **Money Transfers API** - для работы с денежными переводами
