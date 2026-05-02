import { configureStore } from '@reduxjs/toolkit';
import { TypedUseSelectorHook, useDispatch, useSelector } from 'react-redux';

import authReducer from 'store/auth/reducer';
import uiReducer from 'store/ui/reducer';
import profileReducer from 'store/profile/reducer';
import usersReducer from 'store/users/reducer';
import projectsReducer from 'store/projects/root/reducer';
import portfolioReducer from 'store/portfolio/reducer';
import documentsReducer from 'store/documents/reducer';
import { filesReducer } from 'store/files/reducer';
import { stepsApi } from './projects/steps/api';
import { sharesApi } from './projects/shares/api';
import { projectImagesApi } from './projects/images/api';
import { investmentCharacteristicsApi } from './projects/investmentscharacteristics/api';
import { projectInvestmentDocumentTemplatesApi } from './projects/shares/files/api';
import { projectAttachmentsApi } from '../clients/projects/attachments/projectAttachmentsApi';
import { filesApi } from '../clients/filemanagement/filesApi';
import { projectInvestmentCharacteristicsApi } from '@/clients/projects/investment/characteristic/projectInvestmentCharacteristicsApi';
import { projectImageApi } from '@/clients/projects/image/projectImageApi';
import { projectApi } from '@/clients/projects/root/projectApi';
import { projectsApi } from '@/store/projects/root/api';
import { constructionProgressApi } from '@/clients/projects/progress';
import { projectParticipationApi } from '@/clients/projects/projectParticipationApi';
import { diadocApi } from '@/clients/documentmanagement/kontur/diadocApi';
import { documentsApi } from '@/clients/documentmanagement/root/documentsApi';
import { edmsApi } from '@/clients/documentmanagement/edms/edmsApi';

const store = configureStore({
  reducer: {
    auth: authReducer,
    profile: profileReducer,
    ui: uiReducer,
    users: usersReducer,
    projects: projectsReducer,
    portfolio: portfolioReducer,
    documents: documentsReducer,
    files: filesReducer,
    [filesApi.reducerPath]: filesApi.reducer,

    [projectInvestmentCharacteristicsApi.reducerPath]: projectInvestmentCharacteristicsApi.reducer,
    [projectImageApi.reducerPath]: projectImageApi.reducer,
    [projectApi.reducerPath]: projectApi.reducer,

    [projectsApi.reducerPath]: projectsApi.reducer,
    [stepsApi.reducerPath]: stepsApi.reducer,
    [sharesApi.reducerPath]: sharesApi.reducer,
    [projectImagesApi.reducerPath]: projectImagesApi.reducer,
    [projectAttachmentsApi.reducerPath]: projectAttachmentsApi.reducer,
    [investmentCharacteristicsApi.reducerPath]: investmentCharacteristicsApi.reducer,
    [projectInvestmentDocumentTemplatesApi.reducerPath]:
      projectInvestmentDocumentTemplatesApi.reducer,
    [constructionProgressApi.reducerPath]: constructionProgressApi.reducer,

    // Unified Project Participation API (заменяет investmentSharesApi, moneyTransfersApi, actsApi,
    // projectStepsApi, fundraisingStepsApi, trancheGroupStepsApi, projectDocumentTemplatesApi, tranchesApi)
    [projectParticipationApi.reducerPath]: projectParticipationApi.reducer,

    [documentsApi.reducerPath]: documentsApi.reducer,
    [edmsApi.reducerPath]: edmsApi.reducer,
    [diadocApi.reducerPath]: diadocApi.reducer
  },
  middleware: getDefaultMiddleware =>
    getDefaultMiddleware()
      .concat(filesApi.middleware)
      .concat(documentsApi.middleware)
      .concat(diadocApi.middleware)
      .concat(edmsApi.middleware)

      .concat(projectApi.middleware)
      .concat(projectImageApi.middleware)
      .concat(projectInvestmentCharacteristicsApi.middleware)
      .concat(constructionProgressApi.middleware)

      .concat(projectsApi.middleware)
      .concat(stepsApi.middleware)
      .concat(sharesApi.middleware)
      .concat(projectImagesApi.middleware)
      .concat(investmentCharacteristicsApi.middleware)
      .concat(projectInvestmentDocumentTemplatesApi.middleware)
      .concat(projectAttachmentsApi.middleware)

      // Unified Project Participation API middleware
      .concat(projectParticipationApi.middleware)
});

export const useAppDispatch = () => useDispatch<typeof store.dispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
export type RootState = ReturnType<typeof store.getState>;

export default store;
