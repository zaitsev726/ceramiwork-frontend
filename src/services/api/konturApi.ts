import { request } from './api';
import { API_ROUTES } from 'config';
import { KonturStatusType } from "store/profile/types";

export const konturApi = {
    getDiadocStatus: () => request.get<KonturStatusResponse>(API_ROUTES.konturIntegration.getDiadocStatus),
    getSignStatus: () => request.get<KonturStatusResponse>(API_ROUTES.konturIntegration.getSignStatus),
    getDiadocLink: () => request.get<string>(API_ROUTES.konturIntegration.getDiadocAuthorizationLink),
    getSignLink: () => request.get<string>(API_ROUTES.konturIntegration.getSignAuthorizationLink),
    finishDiadocAuth: (code: string) =>
      request.post<boolean>(API_ROUTES.konturIntegration.finishDiadocAuth.replace('{code}', code)),
};

export interface KonturStatusResponse {
    status: KonturStatusType;
}

export interface KonturLinkResponse {
    link: string;
}