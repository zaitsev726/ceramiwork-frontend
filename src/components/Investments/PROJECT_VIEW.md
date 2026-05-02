# ProjectView - Универсальный компонент просмотра проекта

## 📋 Описание

`ProjectView` — это умный роутер-компонент, который автоматически определяет роль пользователя и показывает
соответствующий интерфейс просмотра проекта:

- **Администратор (ADMIN)**: видит `AdminProjectView` с дорожной картой и статистикой долей
- **Инвестор (CUSTOMER)**: видит `InvestorProjectView` с документами, ходом строительства и дорожной картой участника

## 🎯 Зачем это нужно

### Проблема

Раньше были два отдельных роута:

- `/portfolio/projects/:projectId` → InvestorProjectView
- Отдельный роут для админа (не было единого)

**Проблемы старого подхода:**

1. Нужно было знать, какой компонент использовать в роуте
2. Дублирование логики определения роли
3. Сложность поддержки — изменения в двух местах
4. Неудобно для пользователей — разные URL для одного проекта

### Решение

Один компонент `ProjectView`, который:

1. **Автоматически определяет роль** из Redux store
2. **Показывает нужный интерфейс** без дополнительной логики
3. **Единый URL** `/portfolio/projects/:projectId` для всех ролей
4. **Легко расширяется** — добавить новую роль = добавить условие

## 🏗️ Архитектура

### Структура компонента

```
ProjectView (Router Component)
├─ Определяет роль пользователя из Redux
├─ ADMIN → AdminProjectView
│  ├─ Заголовок с инвестиционными характеристиками
│  ├─ Статистика долей (круговая диаграмма)
│  └─ Дорожная карта проекта
│
└─ CUSTOMER/другие → InvestorProjectView
   ├─ Заголовок с инвестиционными характеристиками
   ├─ Карточка быстрого действия
   └─ Табы:
      ├─ Ход строительства
      ├─ Дорожная карта участника
      └─ Документы
```

### Принцип работы

```typescript
export const ProjectView: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  
  // 1. Определяем роль из Redux store
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  // 2. Показываем соответствующий компонент
  if (isAdmin) {
    return <AdminProjectView />;
  }

  return <InvestorProjectView />;
};
```

## 🔌 Интеграция в роуты

### До (старый подход)

```typescript
// routes.tsx
import { InvestorProjectView } from '@/components/Investments';

{
  path: routesPath.portfolioProject,
  element: (
    <ProtectedRoute>
      <InvestorProjectView />
    </ProtectedRoute>
  )
}
```

### После (новый подход)

```typescript
// routes.tsx
import { ProjectView } from '@/components/Investments';

{
  path: routesPath.portfolioProject, // /portfolio/projects/:projectId
  element: (
    <ProtectedRoute>
      <ProjectView />
    </ProtectedRoute>
  )
}
```

## 📚 Использование

### Базовое использование

```typescript
import { ProjectView } from '@/components/Investments';

// В роутах
{
  path: '/portfolio/projects/:projectId',
  element: <ProjectView />
}
```

### Навигация к проекту

```typescript
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';

// В компоненте списка проектов
const navigate = useNavigate();

const handleProjectClick = (projectId: string) => {
  navigate(`/portfolio/projects/${projectId}`);
  // Автоматически откроется:
  // - AdminProjectView для администраторов
  // - InvestorProjectView для инвесторов
};
```

### Проверка роли вручную (если нужно)

```typescript
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';

const MyComponent = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  return (
    <div>
      {isAdmin ? 'Вы администратор' : 'Вы инвестор'}
    </div>
  );
};
```

## 🎨 Что видят разные роли

### 👨‍💼 Администратор (ADMIN)

**URL**: `/portfolio/projects/:projectId`

**Видит:**

1. **Заголовок проекта**
    - Тип проекта (Долевой/Траншевый)
    - Название и описание
    - Количество этапов

2. **Статистика долей** (только для долевых проектов)
    - Круговая диаграмма с процентом продаж
    - Оформлено / Зарезервировано / Доступно
    - Общая сумма инвестиций

3. **Инвестиционные характеристики**
    - Общая сумма инвестиций
    - Доходность
    - Срок инвестиций

4. **Дорожная карта проекта**
    - Все этапы проекта
    - Статусы выполнения
    - Действия для администратора

**НЕ видит:**

- Документы инвестора
- Ход строительства (фото, отчеты)
- Карточку быстрого действия

### 👨‍💻 Инвестор (CUSTOMER)

**URL**: `/portfolio/projects/:projectId`

**Видит:**

1. **Заголовок проекта**
    - Инвестиционные характеристики
    - Статистика ваших долей

2. **Карточка быстрого действия**
    - Что нужно сделать прямо сейчас
    - Кнопки для действий (подписать, оплатить и т.д.)

3. **Табы:**
    - **Ход строительства**: фото, отчеты, прогресс
    - **Дорожная карта участника**: ваш путь в проекте
    - **Документы**: все ваши документы по проекту

**НЕ видит:**

- Статистику продаж всех долей (только своих)
- Административные функции

## 🔧 Расширение функционала

### Добавление новой роли

```typescript
export const ProjectView: FC = () => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;
  const isManager = authUserPreview?.roles === Roles.MANAGER; // Новая роль

  if (isAdmin) {
    return <AdminProjectView />;
  }

  if (isManager) {
    return <ManagerProjectView />; // Новый компонент
  }

  return <InvestorProjectView />;
};
```

### Передача дополнительных props

```typescript
export const ProjectView: FC<{ customProp?: string }> = ({ customProp }) => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  if (isAdmin) {
    return <AdminProjectView customProp={customProp} />;
  }

  return <InvestorProjectView customProp={customProp} />;
};
```

### Условная логика на основе данных проекта

```typescript
import { useParams } from 'react-router-dom';
import { useFindProjectByIdQuery } from '@/clients/projects';

export const ProjectView: FC = () => {
  const { projectId } = useParams();
  const { authUserPreview } = useAppSelector(state => state.auth);
  const { data: project } = useFindProjectByIdQuery(projectId);

  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  // Дополнительная логика на основе данных проекта
  if (isAdmin) {
    if (project?.type === 'ARCHIVED') {
      return <ArchivedAdminProjectView />;
    }
    return <AdminProjectView />;
  }

  return <InvestorProjectView />;
};
```

## 🧪 Тестирование

### Unit тесты

```typescript
import { render, screen } from '@testing-library/react';
import { ProjectView } from './ProjectView';
import { Provider } from 'react-redux';
import { Roles } from '@/store/auth/types';

describe('ProjectView', () => {
  it('показывает AdminProjectView для администратора', () => {
    const store = createMockStore({
      auth: {
        authUserPreview: { roles: Roles.ADMIN }
      }
    });

    render(
      <Provider store={store}>
        <ProjectView />
      </Provider>
    );

    expect(screen.getByText('Статистика продаж долей')).toBeInTheDocument();
  });

  it('показывает InvestorProjectView для инвестора', () => {
    const store = createMockStore({
      auth: {
        authUserPreview: { roles: Roles.CUSTOMER }
      }
    });

    render(
      <Provider store={store}>
        <ProjectView />
      </Provider>
    );

    expect(screen.getByText('Ход строительства')).toBeInTheDocument();
  });
});
```

## 📊 Сравнение с альтернативами

### Вариант 1: Отдельные роуты

```typescript
// ❌ Дублирование логики, разные URL
{
  path: '/admin/projects/:projectId',
  element: <AdminProjectView />
},
{
  path: '/investor/projects/:projectId',
  element: <InvestorProjectView />
}
```

### Вариант 2: Условия в роуте

```typescript
// ❌ Логика в роутах, сложно поддерживать
{
  path: '/projects/:projectId',
  element: user.role === 'ADMIN' ? <AdminProjectView /> : <InvestorProjectView />
}
```

### Вариант 3: ProjectView (текущее решение)

```typescript
// ✅ Чистая архитектура, легко расширять
{
  path: '/portfolio/projects/:projectId',
  element: <ProjectView />
}
```

## 🚀 Лучшие практики

### ✅ DO (Делать)

1. **Используй Redux для определения роли**
   ```typescript
   const { authUserPreview } = useAppSelector(state => state.auth);
   const isAdmin = authUserPreview?.roles === Roles.ADMIN;
   ```

2. **Один URL для всех ролей**
   ```typescript
   // Все роли используют один путь
   navigate(`/portfolio/projects/${projectId}`);
   ```

3. **Документируй различия между ролями**
   ```typescript
   /**
    * ADMIN: Видит статистику всех долей
    * CUSTOMER: Видит только свои доли
    */
   ```

4. **Используй TypeScript для типизации**
   ```typescript
   export const ProjectView: FC = () => { ... }
   ```

### ❌ DON'T (Не делать)

1. **Не проверяй роль в URL**
   ```typescript
   // ❌ Плохо
   if (pathname.includes('admin')) { ... }
   ```

2. **Не дублируй логику определения роли**
   ```typescript
   // ❌ Плохо - логика в каждом компоненте
   const AdminProjectView = () => {
     const isAdmin = checkIfAdmin(); // Дублирование
     ...
   }
   ```

3. **Не создавай отдельные роуты без причины**
   ```typescript
   // ❌ Плохо - лишние роуты
   { path: '/admin-projects/:id', element: <AdminView /> }
   { path: '/investor-projects/:id', element: <InvestorView /> }
   ```

4. **Не смешивай логику ролей в одном компоненте**
   ```typescript
   // ❌ Плохо - спагетти-код
   const ProjectView = () => {
     if (isAdmin) {
       return <div>{ /* admin UI */ }</div>
     } else {
       return <div>{ /* investor UI */ }</div>
     }
   }
   ```

## 🔗 Связанные компоненты

- **AdminProjectView** - интерфейс администратора
- **InvestorProjectView** - интерфейс инвестора
- **ProtectedRoute** - защита роутов
- **useAuth** - хук авторизации

## 📝 Changelog

### v1.0.0 (2025-01-09)

- ✨ Создан компонент `ProjectView`
- ✨ Автоматическое определение роли
- ✨ Интеграция с роутами
- ✨ Поддержка ADMIN и CUSTOMER ролей
- 📚 Полная документация
