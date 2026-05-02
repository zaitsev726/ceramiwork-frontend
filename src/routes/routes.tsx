import { createBrowserRouter, Navigate } from 'react-router-dom';

import { routesPath } from 'routes/index';

import { AuthProvider } from 'hooks/useAuth';

import { ProtectedRoute } from 'components/common/ProtectedRoute';
import { RegistrationPage } from 'components/Registration';
import { LoginPage } from 'components/Login';
import { PasswordRestorePage } from 'components/PasswordRestore';
import { EmailConfirmation } from 'components/EmailConfirmation';
import Layout from 'components/common/Layout';
import Profile from 'components/Profile';
import CompleteData from 'components/CompleteData';
import { UsersPage } from 'components/Users';
import { UserPage } from 'components/User';
import { NotFoundPage } from 'components/common/NotFound';
import { DocumentsSignPage } from 'components/Documents/Sign';
import LegalPage from '../components/About/Legals';
import EDOPage from '../components/About/Edms';
import InvestorDashboard from '@/components/Investments/InvestorDashboard';
import ProjectEditPage from '@/components/Projects2/edit/ProjectEditPage';
import { ProjectCatalog } from '@/components/Projects2/list/ProjectCatalog';
import { ProjectPage } from '@/components/Projects2/overview';
import { ScrollToTop } from '@/components/common/ScrollToTop';
import { ProjectView } from '@/components/Investments';
import { LandingPage } from '@/components/About/Landing/LandingPage';

export const router = createBrowserRouter([
  {
    path: '',
    element: (
      <AuthProvider>
        <ScrollToTop />
        <Layout />
      </AuthProvider>
    ),
    children: [
      { path: '', element: <Navigate to={routesPath.projects} /> },
      { path: routesPath.registration, element: <RegistrationPage /> },
      { path: routesPath.login, element: <LoginPage /> },
      { path: routesPath.passwordRestore, element: <PasswordRestorePage /> },
      {
        path: routesPath.profile,
        element: (
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.completeData,
        element: (
          <ProtectedRoute>
            <CompleteData />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.users,
        element: (
          <ProtectedRoute>
            <UsersPage />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.user,
        element: (
          <ProtectedRoute>
            <UserPage />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.emailConfirmation,
        element: (
          <ProtectedRoute>
            <EmailConfirmation />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.documentsSign,
        element: (
          <ProtectedRoute>
            <DocumentsSignPage />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.info.about,
        element: <LandingPage />
      },
      {
        path: routesPath.info.documents,
        element: <LegalPage />
      },
      {
        path: routesPath.info.edms,
        element: <EDOPage />
      },
      // {
      //   path: routesPath.info.contacts,
      //   element: <ContactsPage />
      // },
      {
        path: routesPath.projects,
        element: <ProjectCatalog />
      },
      {
        path: routesPath.projectsItem,
        element: <ProjectPage />
      },
      {
        path: routesPath.projectEdit,
        element: (
          <ProtectedRoute>
            <ProjectEditPage />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.portfolio,
        element: (
          <ProtectedRoute>
            <InvestorDashboard />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.portfolioProject,
        element: (
          <ProtectedRoute>
            <ProjectView />
          </ProtectedRoute>
        )
      },
      {
        path: routesPath.projects2,
        element: <ProjectCatalog />
      },
      {
        path: routesPath.project2,
        element: <ProjectPage />
      },
      {
        path: routesPath.investorDashboard,
        element: <InvestorDashboard />
      },
      {
        path: routesPath.project2Edit,
        element: <ProjectEditPage />
      },
      {
        path: '*',
        element: <NotFoundPage />
      }
    ]
  }
]);
