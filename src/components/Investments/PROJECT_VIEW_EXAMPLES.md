# Примеры использования ProjectView

## 🚀 Быстрый старт

### 1. Базовое использование в роутах

```typescript
// src/routes/routes.tsx
import { ProjectView } from '@/components/Investments';

{
  path: '/portfolio/projects/:projectId',
  element: (
    <ProtectedRoute>
      <ProjectView />
    </ProtectedRoute>
  )
}
```

### 2. Навигация к проекту

```typescript
import { useNavigate } from 'react-router-dom';

const ProjectsList = () => {
  const navigate = useNavigate();

  const handleProjectClick = (projectId: string) => {
    // Один URL для всех ролей!
    navigate(`/portfolio/projects/${projectId}`);
    
    // Автоматически откроется:
    // - AdminProjectView если пользователь ADMIN
    // - InvestorProjectView если пользователь CUSTOMER
  };

  return (
    <div>
      {projects.map(project => (
        <button onClick={() => handleProjectClick(project.id)}>
          {project.title}
        </button>
      ))}
    </div>
  );
};
```

## 🎭 Примеры для разных сценариев

### Сценарий 1: Карточка проекта в дашборде

```typescript
import { Link } from 'react-router-dom';

const ProjectCard = ({ project }) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{project.title}</CardTitle>
      </CardHeader>
      <CardContent>
        <p>{project.description}</p>
        
        {/* Ссылка работает для всех ролей */}
        <Link to={`/portfolio/projects/${project.id}`}>
          <Button>Открыть проект</Button>
        </Link>
      </CardContent>
    </Card>
  );
};
```

### Сценарий 2: Программная навигация с параметрами

```typescript
import { useNavigate, useSearchParams } from 'react-router-dom';

const ProjectActions = ({ projectId }) => {
  const navigate = useNavigate();

  const openProjectWithTab = (tab: string) => {
    // Навигация с query параметрами
    navigate(`/portfolio/projects/${projectId}?tab=${tab}`);
  };

  return (
    <div>
      <Button onClick={() => openProjectWithTab('construction')}>
        Ход строительства
      </Button>
      <Button onClick={() => openProjectWithTab('documents')}>
        Документы
      </Button>
    </div>
  );
};
```

### Сценарий 3: Хлебные крошки (breadcrumbs)

```typescript
import { useParams, Link } from 'react-router-dom';

const ProjectBreadcrumbs = () => {
  const { projectId } = useParams();

  return (
    <nav className="breadcrumbs">
      <Link to="/portfolio">Портфель</Link>
      <span>/</span>
      <Link to="/portfolio/projects">Проекты</Link>
      <span>/</span>
      <Link to={`/portfolio/projects/${projectId}`}>
        Текущий проект
      </Link>
    </nav>
  );
};
```

## 🔧 Расширенные примеры

### Пример 1: Условное отображение кнопок в зависимости от роли

```typescript
import { useAppSelector } from '@/store';
import { Roles } from '@/store/auth/types';

const ProjectActionsToolbar = ({ projectId }) => {
  const { authUserPreview } = useAppSelector(state => state.auth);
  const isAdmin = authUserPreview?.roles === Roles.ADMIN;

  return (
    <div className="flex gap-2">
      {/* Общая кнопка для всех */}
      <Button onClick={() => navigate(`/portfolio/projects/${projectId}`)}>
        Открыть проект
      </Button>

      {/* Кнопка только для админа */}
      {isAdmin && (
        <Button 
          variant="outline"
          onClick={() => navigate(`/projects/${projectId}/edit`)}>
          Редактировать
        </Button>
      )}
    </div>
  );
};
```

### Пример 2: Уведомление о новых событиях в проекте

```typescript
const ProjectNotification = ({ projectId, hasNewEvents }) => {
  const navigate = useNavigate();

  const handleNotificationClick = () => {
    // При клике на уведомление открываем проект
    // Автоматически откроется нужный интерфейс
    navigate(`/portfolio/projects/${projectId}`);
  };

  if (!hasNewEvents) return null;

  return (
    <div 
      className="notification cursor-pointer"
      onClick={handleNotificationClick}>
      <Badge variant="destructive">Новое</Badge>
      <p>В проекте есть новые события</p>
    </div>
  );
};
```

### Пример 3: Поиск проектов с переходом

```typescript
const ProjectSearch = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const { data: projects } = useSearchProjectsQuery(searchQuery);

  const handleProjectSelect = (project: Project) => {
    // Переход на проект из поиска
    navigate(`/portfolio/projects/${project.id}`);
  };

  return (
    <div>
      <Input 
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder="Поиск проектов..."
      />
      
      <div className="search-results">
        {projects?.map(project => (
          <div 
            key={project.id}
            onClick={() => handleProjectSelect(project)}
            className="cursor-pointer hover:bg-accent p-2 rounded">
            <h4>{project.title}</h4>
            <p className="text-sm text-muted-foreground">
              {project.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};
```

## 📱 Мобильная навигация

### Пример: Drawer с проектами

```typescript
import { Drawer, DrawerContent, DrawerTrigger } from '@/components/ui/drawer';

const MobileProjectsDrawer = ({ projects }) => {
  const navigate = useNavigate();

  return (
    <Drawer>
      <DrawerTrigger asChild>
        <Button>Мои проекты</Button>
      </DrawerTrigger>
      
      <DrawerContent>
        <div className="p-4 space-y-4">
          <h2 className="text-xl font-bold">Ваши проекты</h2>
          
          {projects.map(project => (
            <Card 
              key={project.id}
              onClick={() => {
                navigate(`/portfolio/projects/${project.id}`);
              }}
              className="cursor-pointer hover:bg-accent">
              <CardContent className="p-4">
                <h3 className="font-semibold">{project.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {project.status}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </DrawerContent>
    </Drawer>
  );
};
```

## 🎨 Интеграция с UI библиотеками

### Пример: Tabs с проектами по статусам

```typescript
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';

const ProjectsByStatus = () => {
  const { data: activeProjects } = useGetProjectsByStatusQuery('ACTIVE');
  const { data: completedProjects } = useGetProjectsByStatusQuery('COMPLETED');
  const navigate = useNavigate();

  const ProjectGrid = ({ projects }) => (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {projects.map(project => (
        <Card 
          key={project.id}
          className="cursor-pointer hover:shadow-lg transition-shadow"
          onClick={() => navigate(`/portfolio/projects/${project.id}`)}>
          <CardHeader>
            <CardTitle>{project.title}</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              {project.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  );

  return (
    <Tabs defaultValue="active">
      <TabsList>
        <TabsTrigger value="active">Активные</TabsTrigger>
        <TabsTrigger value="completed">Завершенные</TabsTrigger>
      </TabsList>

      <TabsContent value="active">
        <ProjectGrid projects={activeProjects || []} />
      </TabsContent>

      <TabsContent value="completed">
        <ProjectGrid projects={completedProjects || []} />
      </TabsContent>
    </Tabs>
  );
};
```

## 🔗 Deep Linking

### Пример: Переход по прямой ссылке из email/SMS

```typescript
// Пользователь получает ссылку в email:
// https://app.example.com/portfolio/projects/abc-123?action=sign-document

const ProjectDeepLink = () => {
  const { projectId } = useParams();
  const [searchParams] = useSearchParams();
  const action = searchParams.get('action');

  useEffect(() => {
    if (action === 'sign-document') {
      // После загрузки проекта открываем нужное действие
      // Интерфейс автоматически адаптируется под роль
      console.log('Open document signing modal');
    }
  }, [action]);

  return <ProjectView />; // Автоматически выберет нужный интерфейс
};
```

## 🧪 Примеры для тестирования

### Unit test: Проверка переключения интерфейса

```typescript
import { render, screen } from '@testing-library/react';
import { Provider } from 'react-redux';
import { ProjectView } from '@/components/Investments';
import { Roles } from '@/store/auth/types';

describe('ProjectView', () => {
  const createMockStore = (role: Roles) => ({
    auth: {
      authUserPreview: { roles: role }
    }
  });

  it('показывает AdminProjectView для ADMIN', () => {
    const store = createMockStore(Roles.ADMIN);
    
    render(
      <Provider store={store}>
        <ProjectView />
      </Provider>
    );

    // Проверяем элементы AdminProjectView
    expect(screen.getByText('Статистика продаж долей')).toBeInTheDocument();
    expect(screen.getByText('Дорожная карта проекта')).toBeInTheDocument();
  });

  it('показывает InvestorProjectView для CUSTOMER', () => {
    const store = createMockStore(Roles.CUSTOMER);
    
    render(
      <Provider store={store}>
        <ProjectView />
      </Provider>
    );

    // Проверяем элементы InvestorProjectView
    expect(screen.getByText('Ход строительства')).toBeInTheDocument();
    expect(screen.getByText('Документы')).toBeInTheDocument();
  });
});
```

## 💡 Best Practices

### ✅ DO (Делайте так)

```typescript
// ✅ Используйте единый URL для всех ролей
navigate(`/portfolio/projects/${projectId}`);

// ✅ Проверяйте роль через Redux
const { authUserPreview } = useAppSelector(state => state.auth);
const isAdmin = authUserPreview?.roles === Roles.ADMIN;

// ✅ Используйте TypeScript для типизации
const handleClick = (projectId: string) => { ... };
```

### ❌ DON'T (Не делайте так)

```typescript
// ❌ Не создавайте разные URL для ролей
if (isAdmin) {
  navigate(`/admin/projects/${projectId}`);
} else {
  navigate(`/investor/projects/${projectId}`);
}

// ❌ Не проверяйте роль через localStorage напрямую
const role = localStorage.getItem('userRole'); // Плохо

// ❌ Не дублируйте логику определения роли
const isAdmin = user.role === 'ADMIN'; // В каждом компоненте
```

## 🎓 Заключение

`ProjectView` - это **универсальный роутер**, который:

- ✅ Работает с единым URL для всех ролей
- ✅ Автоматически определяет роль из Redux
- ✅ Показывает соответствующий интерфейс
- ✅ Легко расширяется новыми ролями
- ✅ Следует принципам чистой архитектуры

Используйте эти примеры как основу для ваших проектов! 🚀
