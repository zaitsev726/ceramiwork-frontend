# Изменения: Унификация просмотра проекта с роль-зависимым контентом

## 📋 Что было сделано

Создан универсальный компонент `ProjectView`, который автоматически показывает разный интерфейс в зависимости от роли
пользователя.

## 🎯 Решенная проблема

### До изменений

- Использовался только `InvestorProjectView` в роуте `/portfolio/projects/:projectId`
- Для администратора не было отдельного просмотра через роуты
- Нужно было вручную выбирать, какой компонент использовать

### После изменений

- Единый компонент `ProjectView` в роуте `/portfolio/projects/:projectId`
- Автоматическое переключение интерфейса на основе роли
- Администратор видит `AdminProjectView`, инвестор видит `InvestorProjectView`

## 📁 Созданные файлы

### 1. `/src/components/Investments/ProjectView.tsx`

**Назначение**: Умный роутер-компонент для переключения между интерфейсами

**Функционал**:

- Получает роль пользователя из Redux store
- Показывает `AdminProjectView` для администраторов
- Показывает `InvestorProjectView` для инвесторов и остальных ролей

**Код**:

```typescript
export const ProjectView: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  if (isAdmin) {
    return <AdminProjectView />;
  }

  return <InvestorProjectView />;
};
```

### 2. `/src/components/Investments/PROJECT_VIEW.md`

**Назначение**: Полная документация компонента

**Содержит**:

- Описание компонента и его назначения
- Архитектура и принцип работы
- Примеры использования
- Что видят разные роли
- Лучшие практики и антипаттерны
- Примеры расширения функционала

## 🔧 Измененные файлы

### 1. `/src/components/Investments/index.ts`

**Было**:

```typescript
export { InvestorDashboard } from './InvestorDashboard';
export { InvestorProjectView } from './InvestorProjectView';
export { AdminProjectView } from './AdminProjectView';
export { default } from './InvestorDashboard';
```

**Стало**:

```typescript
export { InvestorDashboard } from './InvestorDashboard';
export { InvestorProjectView } from './InvestorProjectView';
export { AdminProjectView } from './AdminProjectView';
export { ProjectView } from './ProjectView'; // ← Добавлен экспорт
export { default } from './InvestorDashboard';
```

### 2. `/src/routes/routes.tsx`

**Изменение импорта**:

```typescript
// Было
import { InvestorProjectView } from '@/components/Investments';

// Стало
import { ProjectView } from '@/components/Investments';
```

**Изменение роута**:

```typescript
// Было
{
  path: routesPath.portfolioProject,
  element: (
    <ProtectedRoute>
      <InvestorProjectView />
    </ProtectedRoute>
  )
}

// Стало
{
  path: routesPath.portfolioProject, // /portfolio/projects/:projectId
  element: (
    <ProtectedRoute>
      <ProjectView />
    </ProtectedRoute>
  )
}
```

## 🎨 Как это работает

### Поток данных

```
1. Пользователь переходит на /portfolio/projects/:projectId
           ↓
2. Роут вызывает <ProjectView />
           ↓
3. ProjectView получает роль из Redux: state.auth.authUserPreview.roles
           ↓
4. Условие:
   - Если роль === ADMIN → <AdminProjectView />
   - Если роль !== ADMIN → <InvestorProjectView />
           ↓
5. Отображается соответствующий интерфейс
```

### Что видят разные роли

#### 👨‍💼 Администратор (ADMIN)

**Компонент**: `AdminProjectView`

**Видит**:

- ✅ Заголовок с типом проекта (Долевой/Траншевый)
- ✅ Статистику продаж долей (круговая диаграмма)
    - Оформлено / Зарезервировано / Доступно
    - Процент продаж
- ✅ Инвестиционные характеристики
    - Общая сумма инвестиций
    - Доходность
    - Срок инвестиций
- ✅ Дорожную карту проекта (режим участника)

**НЕ видит**:

- ❌ Документы инвестора
- ❌ Ход строительства (фото, отчеты)
- ❌ Карточку быстрого действия

#### 👨‍💻 Инвестор (CUSTOMER)

**Компонент**: `InvestorProjectView`

**Видит**:

- ✅ Заголовок с инвестиционными характеристиками
- ✅ Статистику СВОИХ долей
- ✅ Карточку быстрого действия
    - Что нужно сделать сейчас
    - Кнопки действий (подписать, оплатить)
- ✅ Табы:
    - **Ход строительства**: фото, отчеты, прогресс
    - **Дорожная карта участника**: его путь в проекте
    - **Документы**: все его документы

**НЕ видит**:

- ❌ Статистику всех долей проекта
- ❌ Административные функции

## 📊 Преимущества нового подхода

### ✅ Плюсы

1. **Единый URL для всех ролей**
    - `/portfolio/projects/:projectId` работает для всех
    - Можно делиться ссылками без учета роли

2. **Автоматическое переключение**
    - Не нужно проверять роль вручную
    - Логика централизована в одном месте

3. **Легко расширять**
    - Добавить новую роль = добавить одно условие
    - Не нужно создавать новые роуты

4. **Чистая архитектура**
    - Container/Presentation паттерн
    - Разделение ответственности
    - Переиспользование существующих компонентов

5. **Поддерживаемость**
    - Изменения в одном месте
    - Меньше дублирования кода
    - Понятная структура

### 🔄 Сравнение подходов

| Аспект                      | Старый подход                  | Новый подход                  |
|-----------------------------|--------------------------------|-------------------------------|
| **Количество роутов**       | 1 (только InvestorProjectView) | 1 (универсальный ProjectView) |
| **URL для разных ролей**    | Один и тот же                  | Один и тот же ✅               |
| **Логика определения роли** | Нет (только инвестор)          | Централизованная ✅            |
| **Добавление новой роли**   | Создать новый роут             | Добавить условие ✅            |
| **Дублирование кода**       | Потенциально высокое           | Минимальное ✅                 |
| **Поддерживаемость**        | Средняя                        | Высокая ✅                     |

## 🔗 Зависимости

### Использует

- `useAppSelector` из `@/store` - доступ к Redux store
- `Roles` из `@/store/auth/types` - типы ролей пользователя
- `InvestorProjectView` - интерфейс инвестора
- `AdminProjectView` - интерфейс администратора

### Используется в

- `/src/routes/routes.tsx` - роут `/portfolio/projects/:projectId`

## 🧪 Тестирование

### Проверка функционала

1. **Тест для администратора**:
   ```
   1. Войти как администратор (роль ADMIN)
   2. Перейти на /portfolio/projects/{любой projectId}
   3. Должен увидеть AdminProjectView:
      - Статистику продаж долей
      - Дорожную карту проекта
      - НЕ должен видеть документы и ход строительства
   ```

2. **Тест для инвестора**:
   ```
   1. Войти как инвестор (роль CUSTOMER)
   2. Перейти на /portfolio/projects/{projectId с его долями}
   3. Должен увидеть InvestorProjectView:
      - Карточку быстрого действия
      - Табы: Ход строительства, Дорожная карта, Документы
      - НЕ должен видеть статистику всех долей
   ```

3. **Тест переключения ролей**:
   ```
   1. Войти как инвестор
   2. Перейти на /portfolio/projects/{projectId}
   3. Запомнить отображаемый интерфейс
   4. Выйти и войти как администратор
   5. Перейти на тот же URL
   6. Интерфейс должен измениться на AdminProjectView
   ```

## 📝 Дальнейшие улучшения

### Возможные расширения

1. **Добавление роли менеджера**:
   ```typescript
   if (isAdmin) return <AdminProjectView />;
   if (isManager) return <ManagerProjectView />; // Новое
   return <InvestorProjectView />;
   ```

2. **Передача дополнительных параметров**:
   ```typescript
   export const ProjectView: FC<{ viewMode?: 'detailed' | 'compact' }> = ({ viewMode }) => {
     // ...
     return <InvestorProjectView viewMode={viewMode} />;
   };
   ```

3. **Аналитика просмотров**:
   ```typescript
   useEffect(() => {
     trackPageView('ProjectView', { role: authUserPreview?.roles });
   }, []);
   ```

4. **Условная логика на основе данных проекта**:
   ```typescript
   const { data: project } = useFindProjectByIdQuery(projectId);
   
   if (project?.isArchived) {
     return <ArchivedProjectView />;
   }
   ```

## 🎓 Выводы

✅ **Создан универсальный компонент** `ProjectView` для роль-зависимого отображения

✅ **Интегрирован в роуты** - заменил `InvestorProjectView` на универсальный `ProjectView`

✅ **Автоматическое переключение** - администраторы и инвесторы видят разный контент по одному URL

✅ **Чистая архитектура** - логика определения роли централизована, легко расширяется

✅ **Полная документация** - создан файл PROJECT_VIEW.md с примерами и лучшими практиками

---

**Статус**: ✅ Готово к использованию  
**Ошибки компиляции**: 0 (pre-existing ProtectedRoute errors не связаны с изменениями)  
**Тестирование**: Требуется мануальное тестирование с разными ролями
