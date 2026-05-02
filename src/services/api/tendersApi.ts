import { API_ROUTES } from 'config';
import { request } from './api';
import { fetchResponse } from 'store/tenders/actions';

export const tendersApi = {
  fetchTenders: params => request.get<void>(API_ROUTES.tenders.fetchTenders, params),
  fetchTender: (id: string) =>
    request.get<void>(API_ROUTES.tenders.fetchTender.replace('{id}', id)),
  fetchResponse: (id: string) =>
    request.get<void>(API_ROUTES.tenders.fetchResponse.replace('{id}', id)),
  fetchApplications: (id: string) =>
    request.get<void>(API_ROUTES.tenders.fetchApplications.replace('{materialsTenderId}', id)),
  createApplications: (id: string, data) =>
    request.post<void>(
      API_ROUTES.tenders.createApplications.replace('{materialsTenderId}', id),
      data
    ),
  stopTender: (id: string) =>
    request.post<void>(API_ROUTES.tenders.stopTender.replace('{materialsTenderId}', id)),
  resumeTender: (id: string) =>
    request.post<void>(API_ROUTES.tenders.resumeTender.replace('{materialsTenderId}', id)),
  cancelTender: (id: string) =>
    request.post<void>(API_ROUTES.tenders.cancelTender.replace('{materialsTenderId}', id)),
  applicationDecline: (id: string) =>
    request.post<void>(
      API_ROUTES.tenders.applicationDecline.replace('{materialsTenderApplicationsId}', id)
    ),
  finishModeration: (id: string) =>
    request.post<void>(
      API_ROUTES.tenders.finishModeration.replace('{materialsTenderApplicationsId}', id)
    ),
  fetchDocumentsForTenders: (id: string) =>
    request.get<void>(
      API_ROUTES.tenders.fetchDocumentsForTenders.replace('{materialsTenderApplicationsId}', id)
    ),
  createDocumentsForTenders: (id: string, data: any) =>
    request.post<void>(
      API_ROUTES.tenders.createDocumentsForTenders.replace('{materialsTenderApplicationsId}', id),
      data
    ),
  fetchTendersResult: (id: string) =>
    request.get<void>(API_ROUTES.tenders.fetchTendersResult.replace('{materialsTenderId}', id)),
  fetchTendersAggregatedResult: (id: string) =>
    request.get<void>(
      API_ROUTES.tenders.fetchTendersAggregatedResult.replace('{materialsTenderId}', id)
    )
};
