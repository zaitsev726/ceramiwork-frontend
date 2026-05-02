import {IFileNameData} from "../files/types";

export const DOCUMENTS_GET_LIST = 'documents/getDocumentsList';
export const DOCUMENTS_SAVE = 'documents/saveDocuments';
export const DOCUMENTS_GET_FILE = 'documents/getDocumentFile';
export const DOCUMENTS_REMOVE_FILE = 'documents/removeDocumentFile';
export const DOCUMENTS_FETCH_FILLED = 'documents/fetchFilledDocuments';
export const DOCUMENTS_FETCH_FILE_BY_ID = 'documents/fetchFileById';
export const DOCUMENTS_GET_FROM_ORDER = 'documents/getFromOrder';
export const DOCUMENTS_FETCH_ORDERS_FOR_CUSTOMER = 'documents/fetchOrdersForCustomer';
export const DOCUMENTS_FETCH_ORDERS_FOR_PARTNER = 'documents/fetchPartnerOrderDocuments';
export const DOCUMENTS_ADD_FOR_ORDER = 'documents/addDocuemntsForOrder';
export const DOCUMENTS_CHANGE_VISIBILITY = 'documents/documentsChangedVisibility';
export const DOCUMENTS_GET_PARTNERS_DOCUMENTS = 'documents/documentsGetPartnersDocuments';
export const DOCUMENTS_CHECK_SIGN_IDENTITY = 'documents/checkSignIdentity';
export const DOCUMENTS_GET_SIGN_URL = 'documents/getSignUrl';
export const DOCUMENTS_FINISH_SIGN_AUTH = 'documents/finishSignAuth';

export enum DocumentsType {
  TYPICAL = 'Типовые',
  FILLED = 'Заполненые'
}

export enum SignerType {
  CUSTOMER = 'CUSTOMER',
  REPRESENTATIVE = 'REPRESENTATIVE',
  REALTOR = 'REALTOR',
  LOGISTIC = 'LOGISTIC',
  PROVIDER = 'PROVIDER',
  CONTRACTOR = 'CONTRACTOR',
  SYSTEM = 'SYSTEM',
  ALL = 'ALL'
}

export enum DocumentsCategory {
  SYSTEM = 'SYSTEM',
  EMPLOYMENT = 'EMPLOYMENT',
  PARTICIPANTS = 'PARTICIPANTS',
  PROGRAMS = 'PROGRAMS',
  MORTGAGE = 'MORTGAGE'
}

export interface IDocumentData {
  id: string;
  name: string;
  category: DocumentsCategory;
  type: DocumentsType;
}

export enum UserInSignAuthenticationStatuses {
  NOT_STARTED = 'NOT_STARTED',
  IN_PROCESS = 'IN_PROCESS',
  FINISHED = 'FINISHED'
}

export enum SignProcessStatus {
  CANCELED = 'CANCELED'
}

export interface IDocumentsState {
  documents: {
    data: IDocumentData[];
    totalPages: number;
    totalElements: number;
    pageSize: number;
    pageNum: number;
  };
  orderDocuments: {
    data: [],
  };
  customerDocuments: [];
  currentDocument: IFileData;
  signStatus: UserInSignAuthenticationStatuses;
  signAuthUrl: string;
  signProcessStatus: UserInSignAuthenticationStatuses | SignProcessStatus;
}

export interface IUserDocumentData {
  document: IDocumentResponseData;
  linkedEntity: ILinkedEntityData;
}

export interface ILinkedEntityData {
  id: string;
  publicId: number;
  type: LinkedEntityType;
}

export interface IDocumentResponseData {
  publicId: number;
  fileId: string;
  ownerAuthUserId: string;
  status: UserDocumentStatus;
  externalUrl: string;
  visibleForOwner: boolean;
  name: string;
  extension: string;
}

export enum UserDocumentStatus {
  WAITING_FOR_SENDING = 'WAITING_FOR_SENDING',
  WAITING_FOR_SIGNING = 'WAITING_FOR_SIGNING',
  ONLY_FOR_READING = 'ONLY_FOR_READING',
  FIRST_PARTICIPANT_SIGNED = 'FIRST_PARTICIPANT_SIGNED',
  SECOND_PARTICIPANT_SIGNED = 'SECOND_PARTICIPANT_SIGNED',
}

export enum LinkedEntityType {
  ORDER = 'ORDER',
  ISSUE = 'ISSUE',
  TENDER_APPLICATION = 'TENDER_APPLICATION',
  WAREHOUSE_ORDER = 'WAREHOUSE_ORDER',
}

export interface IFileData {
  fileNameData: IFileNameData;
  data: any,
}

export interface IResultUserDocumentResponse {
  success: boolean;
  value: IUserDocumentData;
  fail: boolean;
  orThrow: ILinkedEntityData;
  errorReason: string;
}

export interface IUserOrderDocumentsResponse {
  data: IUserDocumentData[];
  pageNum: number;
  pageSize: number;
  totalElements: number;
  totalPages: number;
}

export interface IDocumentPreview {
  /**
   * Файловый идентификатор документа
   * Файловый идентификатор документа необходим для получения содержимого документа
   */
  fileId: string;

  /**
   * Идентификатор владельца документа
   */
  ownerAuthUserId: string;

  /**
   * Публичный идентификатор документа.Обозначает порядковый номер документа в системе
   */
  publicId: number;

  /**
   * Информация о имени файла
   */
  fileNameData: IFileNameData;

  /**
   * Внешняя ссылка на оригинал документа. Используется для редиректа на сторонний сервис
   */
  externalUrl: string;

  /**
   * Информация об участниках документа
   */
  participants: IParticipantData[];
}

export enum DocumentParticipantActionType {
  /**
   * Подписание документа
   */
  SIGNER = 'SIGNER',

  /**
   * Просмотр документа
   */
  VIEWER = 'VIEWER'
}

export enum ParticipantType {
  INDIVIDUAL= 'INDIVIDUAL',
  JURIDICAL = 'JURIDICAl'
}

export interface IParticipantData {
  /**
   * Идентификатор пользователя - участника
   */
  authUserId: string;

  /**
   * Тип пользователя - участника
   */
  userType: ParticipantType;

  /**
   * Тип действия участника документа
   */
  actionType: DocumentParticipantActionType;

  /**
   * Порядок участия подписанта в документе
   * Для не подписанта не определен
   */
  participationOrder?: number;

  /**
   * Флаг, указывающий на то, подписал ли пользователь документ
   * Для не подписанта не определен
   */
  signed?: boolean;
}

