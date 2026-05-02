import { request } from './api';
import { API_ROUTES } from 'config';
import {
  DocumentsCategory,
  IFileData,
  IResultUserDocumentResponse,
  IUserDocumentData,
  IUserOrderDocumentsResponse
} from 'store/documents/types';

import { ISortDirection } from './api';

export interface IDocumentsParams {
  category?: DocumentsCategory;
  name?: string;
  direction?: ISortDirection;
}

export const documentsApi = {
  getDocuments: (params: any) => request.get<void>(API_ROUTES.documents.getDocuments, params),
  saveDocuments: (params: any) => request.post<void>(API_ROUTES.documents.saveDocuments, params),
  getDocumentsFile: (fileId: any) =>
    request.get<void>(API_ROUTES.documents.getDocumentsFile.replace('{fileId}', fileId)),
  removeDocumentTemplate: (fileId: any) =>
    request.delete<void>(API_ROUTES.documents.removeDocumentTemplate.replace('{fileId}', fileId)),
  getFilledDocuments: (params: any) =>
    request.get<void>(API_ROUTES.documents.getFilledDocuments, params),
  getDocumentById: (fileId: string) =>
    request.get<IFileData>(API_ROUTES.documents.getDocumentById.replace('{fileId}', fileId)),
  getOrderDocuments: (orderId: string, params: any) =>
    request.get<IUserOrderDocumentsResponse>(API_ROUTES.documents.getOrderDocuments.replace('{orderId}', orderId), params),
  getOrdersTemplateDocuments: (params: any) =>
    request.get<void>(API_ROUTES.documents.getOrdersTemplateDocuments, params),
  addTemplatesForOrder: (id: string, params: any) =>
    request.post<IResultUserDocumentResponse>(API_ROUTES.documents.addTemplatesForOrder.replace('{orderId}', id), params),
  getOrdersTemplateDocumentsForPartners: (id: string, params: any) =>
    request.get<void>(
      API_ROUTES.documents.getOrdersTemplateDocumentsForPartners.replace('{authUserId}', id),
      params
    ),
  changeVisibility: (id: string) =>
    request.post<IUserDocumentData>(API_ROUTES.documents.changeVisibility.replace('{fileId}', id)),
  checkSignIdentity: () => request.get<void>(API_ROUTES.documents.checkSignIdentity),
  getSignUrl: () => request.get<void>(API_ROUTES.documents.getSignUrl),
  finishSignAuth: () => request.post<void>(API_ROUTES.documents.finishSignAuth),
  signDocument: (id: string) =>
      request.post<{ edmsUrl: string }>(API_ROUTES.documents.signDocument, { fileId: id })
};
