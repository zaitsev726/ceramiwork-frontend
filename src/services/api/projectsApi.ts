import { API_ROUTES } from 'config';
import { request } from './api';
import {
  CreateProject,
  IProjectBuilding,
  IProjectItem,
  IProjectSharePreview,
  IProjectShareFilter,
  IProjectStep, IProjectShare, IProjectSharePatch
} from "../../store/projects/root/types";

export const projectsApi = {
  getList: params => request.get<void>(API_ROUTES.projects.getList, params),
  getById: (projectId: string) =>
    request.get<void>(API_ROUTES.projects.getById.replace('{projectId}', projectId)),
  getByIdWithOptions: (projectId: string) =>
    request.get<void>(API_ROUTES.projects.getByIdWithOptions.replace('{projectId}', projectId)),
  getProjectTree: (data: any) => request.post<void>(API_ROUTES.projects.getTree, data),
  getImages: (id: string) =>
    request.get<void>(API_ROUTES.projects.getImages.replace('{imageId}', id)),
  getVillageHouse: (name: string) =>
    request.get<IProjectBuilding>(API_ROUTES.projects.getVillageHouse.replace('{name}', name)),
  getSteps: (params: {projectId: string}) =>
      request.get<IProjectStep[]>(API_ROUTES.projects.getSteps, params),
  createStep: (projectId: string, payload: IProjectStep) =>
      request.post<IProjectStep>(API_ROUTES.projects.createStep.replace('{projectId}', projectId), payload),
  updateStep: (stepId: string, payload: IProjectStep) =>
      request.put<IProjectStep>(API_ROUTES.projects.updateStep.replace('{stepId}', stepId), payload),
  deleteStep: (stepId: string) =>
      request.delete<IProjectStep>(API_ROUTES.projects.deleteStep.replace('{stepId}', stepId)),
  getShares: (filter: IProjectShareFilter) =>
      request.get<IProjectSharePreview[]>(API_ROUTES.projects.getShares, filter),
  getShare: (projectId: string, shareId: string) =>
      request.get<IProjectShare>(API_ROUTES.projects.getShare.replace('{shareId}', shareId)),
  createShare: (projectId: string, payload: IProjectSharePatch) =>
      request.post<IProjectSharePreview>(API_ROUTES.projects.createShare.replace('{projectId}', projectId), payload),
  patchShare: (projectId: string, shareId: string, payload: IProjectSharePatch) =>
      request.patch<IProjectSharePreview>(
          API_ROUTES.projects.patchShare.replace('{shareId}', shareId),
          payload
      ),
  deleteShare: (projectId: string, shareId: string) =>
      request.delete<void>(
          API_ROUTES.projects.deleteShare.replace('{shareId}', shareId),
      ),
  buyShare: (projectId: string, shareId: string, participation: string) =>
      request.post<IProjectSharePreview>(
          API_ROUTES.projects.buyShare.replace('{shareId}', shareId),
          {type: participation}
      ),
  createProject: (payload: CreateProject) => request.post<IProjectItem>(API_ROUTES.projects.create, payload),
  patchProject: (projectId: string, payload: Partial<IProjectItem>) =>
    request.patch<IProjectItem>(API_ROUTES.projects.patch.replace('{projectId}', projectId), payload)
};
