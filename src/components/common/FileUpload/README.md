# UniversalFileUpload

Универсальный компонент для загрузки файлов с поддержкой различных сценариев использования и типов файлов.

## Возможности

- ✅ **Переменное количество файлов** - настраивается через `maxFiles`
- ✅ **Различные сценарии использования** - режимы `form` и `instant`
- ✅ **Предварительный просмотр** - для изображений и документов
- ✅ **Drag & Drop** - перетаскивание файлов
- ✅ **Валидация файлов** - размер и тип файлов
- ✅ **Состояния загрузки** - индикаторы прогресса
- ✅ **Обработка ошибок** - детальные сообщения об ошибках
- ✅ **Модальный просмотр** - открытие файлов в модальном окне
- ✅ **Замена файлов** - возможность заменить существующий файл
- ✅ **Системная цветовая схема** - следует принципам webcode.prompt.md

## Основные пропсы

### Конфигурация
- `maxFiles?: number` - Максимальное количество файлов (по умолчанию: 1)
- `accept?: string` - Типы принимаемых файлов (по умолчанию: '*/*')
- `maxSize?: number` - Максимальный размер в байтах (по умолчанию: 10MB)
- `multiple?: boolean` - Разрешить выбор нескольких файлов

### Данные
- `currentFiles?: FileInfoPreview[]` - Текущие загруженные файлы
- `onFilesChange?: (files: FileInfoPreview[]) => void` - Изменение списка файлов

### Режимы работы
- `uploadMode?: 'form' | 'instant'`
  - `'form'` - только загружает файл, не прикрепляет к сущности
  - `'instant'` - загружает и сразу прикрепляет к сущности

### Callbacks
- `onFileUpload?: (file: File) => Promise<FileInfoPreview>` - Кастомная загрузка
- `onFileRemove?: (fileId: string) => Promise<void>` - Удаление файла
- `onFileAttach?: (fileInfo: FileInfoPreview) => Promise<void>` - Прикрепление к сущности

### UI
- `label?: string` - Подпись компонента
- `placeholder?: string` - Текст placeholder
- `showPreview?: boolean` - Показывать предварительный просмотр
- `disabled?: boolean` - Отключенное состояние

## Примеры использования

### 1. Простая загрузка изображения

```tsx
import { UniversalFileUpload } from '@/components/common/FileUpload/UniversalFileUpload';

const [image, setImage] = useState<FileInfoPreview | null>(null);

<UniversalFileUpload
  maxFiles={1}
  accept="image/*"
  currentFiles={image ? [image] : []}
  onFilesChange={(files) => setImage(files[0] || null)}
  uploadMode="form"
  label="Загрузить изображение"
/>
```

### 2. Мгновенное прикрепление документов

```tsx
const [documents, setDocuments] = useState<FileInfoPreview[]>([]);

const handleAttach = async (fileInfo: FileInfoPreview) => {
  await attachToProject(projectId, fileInfo.id);
};

<UniversalFileUpload
  maxFiles={10}
  accept=".pdf,.doc,.docx"
  multiple={true}
  currentFiles={documents}
  onFilesChange={setDocuments}
  onFileAttach={handleAttach}
  uploadMode="instant"
  label="Документы проекта"
/>
```

### 3. Замена существующего файла

```tsx
const [currentFile, setCurrentFile] = useState<FileInfoPreview>({
  id: 'existing-id',
  filenameData: { name: 'document', extension: 'pdf' }
});

<UniversalFileUpload
  maxFiles={1}
  currentFiles={[currentFile]}
  onFilesChange={(files) => setCurrentFile(files[0])}
  uploadMode="form"
  label="Заменить документ"
/>
```

### 4. Кастомная обработка загрузки

```tsx
const handleCustomUpload = async (file: File): Promise<FileInfoPreview> => {
  // Ваша логика загрузки
  const result = await customUploadAPI(file);
  return result;
};

<UniversalFileUpload
  onFileUpload={handleCustomUpload}
  uploadMode="form"
  label="Загрузка с кастомной обработкой"
/>
```

## Интеграция с формами

### Форма создания этапа строительства

```tsx
const CreateStageForm = () => {
  const [stageData, setStageData] = useState({
    title: '',
    completionDate: '',
    imageId: undefined as string | undefined
  });

  const handleImageChange = (files: FileInfoPreview[]) => {
    setStageData(prev => ({
      ...prev,
      imageId: files[0]?.id
    }));
  };

  return (
    <form>
      <input 
        value={stageData.title}
        onChange={(e) => setStageData(prev => ({ ...prev, title: e.target.value }))}
        placeholder="Название этапа"
      />
      
      <UniversalFileUpload
        maxFiles={1}
        accept="image/*"
        onFilesChange={handleImageChange}
        uploadMode="form"
        label="Изображение этапа"
      />
      
      <input 
        type="date"
        value={stageData.completionDate}
        onChange={(e) => setStageData(prev => ({ ...prev, completionDate: e.target.value }))}
      />
    </form>
  );
};
```

## Типы файлов

Компонент автоматически определяет тип файла по расширению:

- **Изображения**: jpg, jpeg, png, gif, webp, svg, bmp
- **Документы**: все остальные типы файлов

Для изображений показывается превью, для документов - иконка документа.

## Обработка ошибок

Компонент валидирует:
- Размер файла (maxSize)
- Тип файла (accept)
- Количество файлов (maxFiles)

Все ошибки отображаются пользователю с детальными сообщениями.

## Accessibility

- Поддержка клавиатуры
- Правильная семантическая разметка
- ARIA атрибуты для screen readers
- Высокий контраст цветов

## Зависимости

- `@/components/ui/*` - UI компоненты shadcn
- `@/clients/filemanagement/filesApi` - API для загрузки файлов
- `@/clients/filemanagement/dto/FileInfoPreview` - типы данных
- `lucide-react` - иконки