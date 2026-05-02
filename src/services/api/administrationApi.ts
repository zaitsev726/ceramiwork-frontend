import { request } from './api';
import { API_ROUTES } from 'config';

export const administrationApi = {
  regions: () => request.get<void>(API_ROUTES.administration.regions)
};
