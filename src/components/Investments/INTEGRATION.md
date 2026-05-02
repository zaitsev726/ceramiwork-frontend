# 🚀 Инструкции по интеграции компонентов Investments

## Добавление маршрутов в приложение

### Шаг 1: Обновить `routesPath.tsx`

Добавьте новые пути в файл `/src/routes/routesPath.tsx`:

```tsx
export const routesPath = {
  // ... существующие пути ...
  
  // Investments - Портфель инвестора
  investments: '/investments',                              // Главная страница портфеля
  investmentProject: '/investments/projects/:projectId',    // Детальный просмотр проекта
};
```

### Шаг 2: Обновить `routes.tsx`

Добавьте маршруты в файл `/src/routes/routes.tsx`:

```tsx
import { InvestorDashboard, InvestorProjectView } from '@/components/Investments';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // ... существующие маршруты ...
      
      // Портфель инвестора
      {
        path: routesPath.investments,
        element: (
          <ProtectedRoute>
            <InvestorDashboard />
          </ProtectedRoute>
        ),
      },
      
      // Детальный просмотр проекта инвестора
      {
        path: routesPath.investmentProject,
        element: (
          <ProtectedRoute>
            <InvestorProjectView />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
```

### Шаг 3: Добавить в навигацию

Обновите компонент навигации (например, `Header.tsx` или `Sidebar.tsx`):

```tsx
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';
import { Wallet } from 'lucide-react';

// В компоненте навигации
<nav>
  {/* ... другие пункты меню ... */}
  
  <Button
    variant="ghost"
    onClick={() => navigate(routesPath.investments)}
    className="flex items-center gap-2"
  >
    <Wallet className="h-5 w-5" />
    Мои инвестиции
  </Button>
</nav>
```

## 🔗 Навигационные связи

### Из других компонентов в портфель:

```tsx
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';

const navigate = useNavigate();

// После успешного участия в проекте
navigate(routesPath.investments);

// Из профиля пользователя
navigate(routesPath.investments);
```

### Из портфеля к проекту:

```tsx
// InvestorDashboard → InvestorProjectView
navigate(`/investments/projects/${projectId}`);
```

### Из проекта обратно в портфель:

```tsx
// InvestorProjectView → InvestorDashboard
navigate('/investments');
```

## 🔐 Защита маршрутов

Убедитесь, что маршруты защищены `ProtectedRoute`:

```tsx
import { ProtectedRoute } from '@/components/common/ProtectedRoute';

{
  path: routesPath.investments,
  element: (
    <ProtectedRoute requiredRole="INVESTOR">
      <InvestorDashboard />
    </ProtectedRoute>
  ),
}
```

## 📱 Breadcrumbs (опционально)

Добавьте breadcrumbs для улучшения навигации:

```tsx
import { Breadcrumbs } from '@/components/common/Breadcrumbs';

// В InvestorProjectView
<Breadcrumbs
  items={[
    { label: 'Главная', path: '/' },
    { label: 'Мои инвестиции', path: '/investments' },
    { label: project.title, path: `/investments/projects/${project.id}` },
  ]}
/>
```

## 🎨 Интеграция с существующими компонентами

### Связь с модалками участия в проектах:

После успешного участия в проекте перенаправляйте в портфель:

```tsx
// В BuyLoanProjectModal.tsx или BuyPurchaseAgreementProjectModal.tsx

const handleSuccess = () => {
  // Показать уведомление об успехе
  toast.success('Вы успешно приняли участие в проекте!');
  
  // Перенаправить в портфель
  navigate('/investments');
};
```

### Связь с каталогом проектов:

Добавьте кнопку перехода в портфель:

```tsx
// В ProjectsList или ProjectsOverview
<Button
  variant="outline"
  onClick={() => navigate('/investments')}
  className="flex items-center gap-2"
>
  <Wallet className="h-4 w-4" />
  Мой портфель
</Button>
```

## 🧪 Тестирование навигации

Проверьте следующие сценарии:

1. ✅ Переход из главной страницы → Портфель
2. ✅ Переход из портфеля → Детали проекта
3. ✅ Переход из деталей проекта → Обратно в портфель
4. ✅ Переход после участия в проекте → Портфель
5. ✅ Прямой доступ по URL `/investments`
6. ✅ Прямой доступ по URL `/investments/projects/:projectId`
7. ✅ Редирект неавторизованных пользователей

## 📋 Константы для навигации

Создайте константы для часто используемых путей:

```tsx
// src/common/constants/navigation.ts
export const NAVIGATION_PATHS = {
  INVESTMENTS: '/investments',
  INVESTMENT_PROJECT: (projectId: string) => `/investments/projects/${projectId}`,
} as const;

// Использование
navigate(NAVIGATION_PATHS.INVESTMENTS);
navigate(NAVIGATION_PATHS.INVESTMENT_PROJECT(project.id));
```

## 🔄 URL параметры

### Получение projectId в InvestorProjectView:

```tsx
import { useParams } from 'react-router-dom';

const { projectId } = useParams<{ projectId: string }>();
```

### Опциональные query параметры:

```tsx
// Переход с query параметрами
navigate(`/investments?filter=active&sort=date`);

// Получение query параметров
import { useSearchParams } from 'react-router-dom';

const [searchParams] = useSearchParams();
const filter = searchParams.get('filter'); // 'active'
const sort = searchParams.get('sort');     // 'date'
```

## 🎯 Полный пример интеграции

```tsx
// src/routes/routes.tsx
import { createBrowserRouter } from 'react-router-dom';
import { RootLayout } from '@/layouts/RootLayout';
import { ProtectedRoute } from '@/components/common/ProtectedRoute';
import { InvestorDashboard, InvestorProjectView } from '@/components/Investments';
import { routesPath } from './routesPath';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      // Investments
      {
        path: routesPath.investments,
        element: (
          <ProtectedRoute requiredRole="INVESTOR">
            <InvestorDashboard />
          </ProtectedRoute>
        ),
      },
      {
        path: routesPath.investmentProject,
        element: (
          <ProtectedRoute requiredRole="INVESTOR">
            <InvestorProjectView />
          </ProtectedRoute>
        ),
      },
    ],
  },
]);
```

```tsx
// src/routes/routesPath.tsx
export const routesPath = {
  // ... другие пути
  investments: '/investments',
  investmentProject: '/investments/projects/:projectId',
};
```

```tsx
// src/components/Header/Header.tsx
import { useNavigate } from 'react-router-dom';
import { routesPath } from '@/routes';
import { Wallet } from 'lucide-react';
import { Button } from '@/components/ui/button';

export const Header = () => {
  const navigate = useNavigate();
  
  return (
    <header>
      <nav>
        <Button
          variant="ghost"
          onClick={() => navigate(routesPath.investments)}
        >
          <Wallet className="h-4 w-4 mr-2" />
          Мои инвестиции
        </Button>
      </nav>
    </header>
  );
};
```

## ✅ Чек-лист интеграции

- [ ] Добавлены пути в `routesPath.tsx`
- [ ] Добавлены маршруты в `routes.tsx`
- [ ] Добавлена защита маршрутов (`ProtectedRoute`)
- [ ] Добавлены пункты в навигацию (Header/Sidebar)
- [ ] Настроены переходы после участия в проекте
- [ ] Протестированы все навигационные сценарии
- [ ] Добавлены breadcrumbs (опционально)
- [ ] Проверена работа на мобильных устройствах

## 🐛 Возможные проблемы

### Проблема: 404 при прямом доступе к `/investments/projects/:projectId`

**Решение**: Убедитесь, что в Vite/Webpack настроен `historyApiFallback`:

```js
// vite.config.js
export default {
  server: {
    historyApiFallback: true,
  },
};
```

### Проблема: Компоненты не импортируются

**Решение**: Проверьте путь импорта и наличие экспорта в `index.ts`:

```tsx
// src/components/Investments/index.ts
export { InvestorDashboard } from './InvestorDashboard';
export { InvestorProjectView } from './InvestorProjectView';
```

### Проблема: Неправильная типизация параметров URL

**Решение**: Явно типизируйте `useParams`:

```tsx
const { projectId } = useParams<{ projectId: string }>();

if (!projectId) {
  navigate('/investments');
  return null;
}
```
