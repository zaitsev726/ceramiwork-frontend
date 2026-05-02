export const UI_REGIONS = 'ui/regions';

export enum PartnerType {
  CONTRACTOR = 'CONTRACTOR',
  OTHER = ''
}

export interface IRepresentative {
  id: string;
  organizationName: string;
  regions: Array<string>;
}

export interface IUIState {
  isGuest: boolean;
  isHideOverflow: boolean;
  partnerType: PartnerType;
  regionFilters: any;
  regionList: Array<IRegion>;
  regionMap: Array<object>;
  notifications: Array<INotification>;
  isProToggle: boolean;
  isShowConfirmationModal: boolean;
  confirmationModalAction: any;
  representatives: Array<IRepresentative>;
  isSpinnerShow: boolean;
}

export interface INotification {
  type: string;
  id: number;
  message: string;
  header: string;
  errorType: string;
}

export interface IRegion {
  region: string;
  value: string;
}
