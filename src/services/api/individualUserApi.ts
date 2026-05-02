import {request} from './api';
import {API_ROUTES} from 'config';
import {IIndividualUserPreview} from "../../store/profile/types";

export const individualUserApi = {
    getIndividualUser: () => request.get<IIndividualUserPreview>(API_ROUTES.individualUser.get),
    getIndividualUserById: (id: string) => request.get<IIndividualUserPreview>(API_ROUTES.individualUser.getById.replace('{authUserId}', id)),
    createIndividualUser: (data: ICreateIndividualUserData) => request.post<IIndividualUserPreview>(API_ROUTES.individualUser.create, data),
    updateIndividualUser: (data: IUpdateIndividualUserData) =>
        request.put<IIndividualUserPreview>(API_ROUTES.individualUser.update, data),
};

export interface ICreateIndividualUserData {
    name: string,
    individualCustomerInn: string,
    individualCustomerIian: string,
    individualCustomerDateOfBirth: string,
    individualCustomerResidenceAddress: string,
    passportSeries: string,
    passportNumber: string,
    passportIssueDate: string,
    passportIssuedBy: string,
    bankAccount: string,
    bankCorrespondentAccount: string,
    bankName: string,
    bankInn: string,
    bankBic: string,
}

export interface IUpdateIndividualUserData {
    name: string,
    individualCustomerInn: string,
    individualCustomerIian: string,
    individualCustomerDateOfBirth: string,
    individualCustomerResidenceAddress: string,
    passportSeries: string,
    passportNumber: string,
    passportIssueDate: string,
    passportIssuedBy: string,
}
