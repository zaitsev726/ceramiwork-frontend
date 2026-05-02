import { request } from './api';
import { API_ROUTES } from 'config';

export const commercialApi = {
  getCategory: () => request.get<void>(API_ROUTES.commercial.getCategory),
  fetchNomenclatureCategoriesByCode: (code: string) =>
    request.get<void>(
      API_ROUTES.commercial.fetchNomenclatureCategoriesByCode.replace('{code}', code)
    ),
  createCategory: (code: string, data: any) =>
    request.post<void>(API_ROUTES.commercial.createCategory.replace('{code}', code), data),
  deleteCategory: (code: string, categoryId: string) =>
    request.delete<void>(
      API_ROUTES.commercial.deleteCategory.replace('{code}', code).replace('{id}', categoryId)
    ),
  getTemplate: (categoryId: string) =>
    request.get<void>(API_ROUTES.commercial.getTemplate.replace('{categoryId}', categoryId)),
  createOffer: (data: any) => request.post<void>(API_ROUTES.commercial.createOffer, data),
  getOffers: (data: any) => request.get<void>(API_ROUTES.commercial.getOffers, data),
  getOffer: () => request.get<void>(API_ROUTES.commercial.getOffer),
  updateOffer: (data: any) => request.put<void>(API_ROUTES.commercial.updateOffer, data),
  getUserOffer: (categoryId: string, partnerId: string) =>
    request.get<void>(
      API_ROUTES.commercial.getUserOffer
        .replace('{categoryId}', categoryId)
        .replace('{partnerId}', partnerId)
    ),
  fetchNomenclature: (categoryIds: any, code: string) =>
    request.get<void>(API_ROUTES.commercial.fetchNomenclature.replace('{code}', code), {
      categoryIds: [categoryIds]
    }),
  updateNomenclature: (code: string, data: any) =>
    request.post<void>(API_ROUTES.commercial.updateNomenclature.replace('{code}', code), data),
  addNomenclature: (data: any) => request.post<void>(API_ROUTES.commercial.addNomenclature, data),
  fetchNomenclatureNamespace: () =>
    request.get<void>(API_ROUTES.commercial.fetchNomenclatureNamespace),
  fetchNomenclatureNamespaceByCode: (code: string) =>
    request.get<void>(
      API_ROUTES.commercial.fetchNomenclatureNamespaceByCode.replace('{code}', code)
    ),
  getCommercialCategories: (archive: boolean, partnerId: string, ownFilled: boolean) =>
    request.get<CommercialCategoryResponse>(
      API_ROUTES.commercial.getCommercialCategories, { archive: archive, partnerId: partnerId, ownFilled: ownFilled }
    ),
  updateCommercialOffers: (data: CommercialOffersData) =>
    request.put<CommercialOfferResponseData[]>(API_ROUTES.commercial.updateCommercialOffers, data),
  createCommercialOffers: (data: CommercialOffersData) =>
    request.post<CommercialOfferResponseData[]>(API_ROUTES.commercial.createCommercialOffers, data),
  getCommercialOffers: (params: any) =>
    request.get<CommercialOfferResponseData[]>(API_ROUTES.commercial.getCommercialsOffers, params),
};

export interface CommercialOffersData {
  data: CommercialOfferData[]
}

export interface CommercialOfferData {
  id: number;
  unitPrice: number;
}

export interface CommercialCategoryResponse {
  data: CommercialCategory[]
}

export interface CommercialCategory {
  id: string;
  namespaceCode:NamespaceCode;
  name: string;
  deleted: boolean;
}

export enum NamespaceCode {
  INSTRUMENTS = 'INSTRUMENTS',
  MATERIALS = 'MATERIALS',
  WORKS = 'WORKS',
  MACHINES = 'MACHINES'
}

export interface CommercialOfferResponseData {
  id: number,
  productionTime: number,
  unitPrice: number
  categoryId: string,
  title: string,
  nomenclatureId: string,
  documentLink: string,
}