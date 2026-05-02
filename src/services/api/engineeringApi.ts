import { request } from './api';
import { API_ROUTES } from 'config';

export const engineeringApi = {
  fetchEngineeringProjects: data =>
    request.get<void>(API_ROUTES.engineering.fetchEngineeringProjects, data),
  fetchEngineeringProject: (id: string) =>
    request.get<void>(API_ROUTES.engineering.fetchEngineeringProject.replace('{id}', id)),
  createDraftEngineeringProjects: data =>
    request.post<void>(API_ROUTES.engineering.createDraftEngineeringProjects, data),
  featchEngineeringProjectsConfiguration: (id: string) =>
    request.get<void>(
      API_ROUTES.engineering.featchEngineeringProjectsConfiguration.replace('{id}', id)
    ),
  featchEngineeringProjectsConfigurationByFloars: data =>
    request.get<void>(API_ROUTES.engineering.featchEngineeringProjectsConfigurationByFloars, data),
  saveDataOnFirstStep: (id, data) =>
    request.post<void>(API_ROUTES.engineering.saveDataOnFirstStep.replace('{id}', id), data),
  featchEngineeringProjectsSpecification: (id, data) =>
    request.get<void>(
      API_ROUTES.engineering.featchEngineeringProjectsSpecification.replace('{id}', id),
      data
    )
};
