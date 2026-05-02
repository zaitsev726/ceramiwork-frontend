import {request} from './api';
import {API_ROUTES} from 'config';
import {OrganizationPreview, OrganizationType, Regions, ResponsiblePerson} from "../../store/profile/types";

export const organizationApi = {
    getOrganization: () => request.get<OrganizationPreview>(API_ROUTES.organization.get),
    getOrganizationById: (id: string) => request.get<OrganizationPreview>(API_ROUTES.organization.getById.replace('{authUserId}', id)),
    createOrganization: (data: CreateOrganizationData) => request.post<OrganizationPreview>(API_ROUTES.organization.create, data),
    updateOrganization: (data: UpdateOrganizationData) =>
        request.put<OrganizationPreview>(API_ROUTES.organization.update, data),
};

export interface UpdateOrganizationData {
    regions: Regions[],
    responsiblePerson: ResponsiblePerson,
}

export interface EntrepreneurPayload {
    organizationType: OrganizationType;
    kpp: string;
    ogrn: string;
}

export interface JuridicalPayload {
    organizationType: OrganizationType;
    ogrnip: string;
}

export interface CreateOrganizationData {
    regions: Regions[],
    name: string,
    legalAddress: string,
    organizationInn: string,
    responsiblePerson: ResponsiblePerson,
    bankAccount: string,
    correspondentAccount: string,
    bankName: string,
    inn: string,
    bic: string,
    payload: EntrepreneurPayload | JuridicalPayload,
}