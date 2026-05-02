import { request } from './api';

import { API_ROUTES } from 'config';
import { OrdersAggregatedData } from "store/orders/types";
import { IResultUserDocumentResponse, IUserDocumentData } from "store/documents/types";

export const ordersApi = {
  list: (params: object) => request.get<void>(API_ROUTES.orders.list, params),
  getById: (id: string) => request.get<void>(API_ROUTES.orders.item.replace('{orderId}', id)),
  archive: (params: any) => request.get<void>(API_ROUTES.orders.archive, params),
  archivePartners: (params: any) => request.get<void>(API_ROUTES.orders.archivePartners, params),
  usersOrder: (id, params) =>
    request.get<void>(API_ROUTES.orders.usersOrder.replace('{authUserId}', id), params),
  editLandData: (id, params) =>
    request.put<void>(API_ROUTES.orders.editLandData.replace('{orderId}', id), params),
  edit: (id, params) => request.put<void>(API_ROUTES.orders.edit.replace('{orderId}', id), params),
  addDocuments: (id, params) =>
    request.post<IUserDocumentData>(API_ROUTES.orders.addDocuments.replace('{orderId}', id), params),
  editDocuments: (id, params) =>
    request.put<void>(API_ROUTES.orders.editDocuments.replace('{orderId}', id), params),
  removeDocuments: (orderId: string, fileId: string) =>
    request.delete<string>(
      API_ROUTES.orders.removeDocuments
        .replace('{orderId}', orderId)
        .replace('{fileId}', fileId)
    ),
  addPartnerDocuments: (id, params) =>
    request.post<IUserDocumentData>(API_ROUTES.partners.addDocumentPartnerOrder.replace('{orderExecutionIssueId}', id), params),
  addPartnerTemplateDocuments: (id, params) =>
    request.post<IResultUserDocumentResponse>(API_ROUTES.partners.addDocumentTemplatePartnerOrder.replace('{orderExecutionIssueId}', id), params),
  removePartnerDocuments: (orderExecutionIssueId, fileId) =>
    request.delete<void>(
      API_ROUTES.partners.deleteDocumentFromOrder
        .replace('{orderExecutionIssueId}', orderExecutionIssueId)
        .replace('{fileId}', fileId)
    ),
  create: (params: any) => request.post<void>(API_ROUTES.orders.create, params),
  assignExecutors: (id, params) =>
    request.post<void>(API_ROUTES.orders.assignExecutors.replace('{orderId}', id), params),
  getAggregatedInfo: (id: string) => request.get<OrdersAggregatedData>(API_ROUTES.orders.getAggregatedInfo.replace('{authUserId}', id)),
};
