import { API_ROUTES } from 'config';
import { request } from './api';
import { IStatus } from 'store/partners/types';
import { Regions } from 'store/profile/types';
import { IUserOrderDocumentsResponse } from "store/documents/types";

export const partnersApi = {
  fetchPartners: data => request.get<void>(API_ROUTES.partners.fetchPartners, data),
  getPartners: () => request.get<void>(API_ROUTES.partners.fetchList),
  updateStatus: (id: string, data: IStatus) =>
    request.put<void>(API_ROUTES.partners.updateStatus.replace('{issuePartnerId}', id), data),
  createIssue: (data: any) => request.post<void>(API_ROUTES.partners.createIssue, data),
  getOrders: (data: any) => request.get<void>(API_ROUTES.partners.getOrders, data),
  getExecutors: (data: any) => request.get<void>(API_ROUTES.partners.getExecutors, data),
  getOrderExecutionIssueId: (orderExecutionIssueId: string) =>
    request.get<void>(
      API_ROUTES.partners.getPartnerIssue.replace('{orderExecutionIssueId}', orderExecutionIssueId)
    ),
  getPartnerInfo: (partnerId: string) =>
    request.get<PartnerData>(API_ROUTES.partners.getPartnerInfo.replace('{partnerId}', partnerId)),
  getPartnerByAuthId: (authUserId: string) =>
      request.get<PartnerData>(API_ROUTES.partners.getPartnerByAuthId.replace('{authUserId}', authUserId)),
  updatePartnerIssue: data => request.put<void>(API_ROUTES.partners.updateIssue, data),
  fetchRepresentatives: (data: any) =>
    request.get<void>(API_ROUTES.partners.fetchRepresentatives, data),
  fetchOrderDocuments: (id: string, params: any) =>
    request.get<IUserOrderDocumentsResponse>(API_ROUTES.partners.fetchOrderDocuments.replace('{id}', id), params),
};

export enum PartnerType {
  LOGISTIC = 'LOGISTIC',
  PROVIDER = 'PROVIDER',
  REPRESENTATIVE = 'REPRESENTATIVE',
  REALTOR = 'REALTOR',
  CONTRACTOR = 'CONTRACTOR'
}

export enum WorkType {
  GEOLOGY = 'GEOLOGY',
  CONSTRUCTION = 'CONSTRUCTION',
  FURNITURE = 'FURNITURE',
  REPAIR = 'REPAIR',
  TECHNICAL_SUPERVISION = 'TECHNICAL_SUPERVISION',
  SERVICE = 'SERVICE'
}

export enum PartnerStatus {
  INACTIVE = 'INACTIVE',
  ACTIVE = 'ACTIVE',
  DISABLED = 'DISABLED'
}

export interface PartnerData {
  id: string;
  authUserId: string;
  organizationName: string;
  ogrn: string;
  kpp: string;
  inn: string;
  phoneNumber: string;
  partnerType: PartnerType;
  workType: WorkType;
  regions: Regions;
  partnerStatus: PartnerStatus;
  responsiblePersonName: string;
  address: string;
}
