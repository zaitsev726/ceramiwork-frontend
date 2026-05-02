import { request } from './api';
import { API_ROUTES } from 'config';

export const buildingStructuresApi = {
  fetchCategories: () => request.get<void>(API_ROUTES.buildingStructures.fetchCategories),
  addCategory: name =>
    request.post<void>(API_ROUTES.buildingStructures.addCategory, { name: name }),
  fetchCategorieById: (id: string) =>
    request.get<void>(API_ROUTES.buildingStructures.fetchCategorieById.replace('{id}', id)),
  removeCategorieById: (id: string) =>
    request.delete<void>(API_ROUTES.buildingStructures.removeCategoryById.replace('{id}', id)),

  createComponent: (id: string, data: any) =>
    request.post<void>(API_ROUTES.buildingStructures.createComponent.replace('{id}', id), data),

  fetchComponentsById: (id: string) =>
    request.get<void>(API_ROUTES.buildingStructures.fetchComponentsById.replace('{id}', id)),
  updateComponentsById: (id: string, data: any) =>
    request.put<void>(API_ROUTES.buildingStructures.updateComponentsById.replace('{id}', id), data),
  removeComponentById: (id: string) =>
    request.delete<void>(API_ROUTES.buildingStructures.removeComponentById.replace('{id}', id)),
  publishComponentById: (id: string) =>
    request.put<void>(API_ROUTES.buildingStructures.publishComponentById.replace('{id}', id)),
  hideComponentById: (id: string) =>
    request.put<void>(API_ROUTES.buildingStructures.hideComponentById.replace('{id}', id)),
  addStepToComponent: (id: string, params: any) =>
    request.post<void>(
      API_ROUTES.buildingStructures.addStepToComponent.replace('{id}', id),
      params
    ),

  fetchStepById: (id: string) =>
    request.get<void>(API_ROUTES.buildingStructures.fetchStepById.replace('{id}', id)),
  updateStepById: (id: string, data: {}) =>
    request.put<void>(API_ROUTES.buildingStructures.updateStepById.replace('{id}', id), data),
  removeStepById: (id: string) =>
    request.delete<void>(API_ROUTES.buildingStructures.removeStepById.replace('{id}', id)),
  addSubStep: (id: string, data: any) =>
    request.post<void>(API_ROUTES.buildingStructures.addSubStep.replace('{id}', id), data),

  fetchSubStepById: (id: string) =>
    request.get<void>(API_ROUTES.buildingStructures.fetchSubStepById.replace('{id}', id)),
  updateSubStepById: (id: string, data: any) =>
    request.put<void>(API_ROUTES.buildingStructures.updateSubStepById.replace('{id}', id), data),
  removeSubStepById: (id: string) =>
    request.delete<void>(API_ROUTES.buildingStructures.removeSubStepById.replace('{id}', id)),
  updateSubStepImage: (id: string, image: any) =>
    request.put<void>(API_ROUTES.buildingStructures.updateSubStepImage.replace('{id}', id), image),
  removeSubStepImage: (id: string, imageId: string) =>
    request.delete<void>(
      API_ROUTES.buildingStructures.removeSubStepImage
        .replace('{id}', id)
        .replace('{imageId}', imageId)
    ),
  fetchProjectOptions: () => request.get<void>(API_ROUTES.buildingStructures.fetchProjectOptions)
};
