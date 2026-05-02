import {IInvestmentCharacteristics} from "../investmentscharacteristics/types";

export const PROJECTS_LIST = 'projects/fetchProjects';
export const PROJECTS_WITH_OPTIONS = 'project/fetchProjectWithOption';
export const PROJECT_FETCH_LIST = 'project/fetchList';
export const PROJECTS_FETCH_MARKET_LIST = 'project/fetchMarketsList';
export const PROJECTS_FETCH_STEPS = 'project/steps';
export const PROJECTS_CREATE_STEP = 'project/steps/create';
export const PROJECTS_UPDATE_STEP = 'project/steps/update';
export const PROJECTS_DELETE_STEP = 'project/steps/delete';
export const PROJECTS_FETCH_SHARES = 'project/shares';
export const PROJECTS_FETCH_SHARE = 'project/share';
export const PROJECTS_CREATE_SHARE = 'project/shares/create';
export const PROJECTS_PATCH_SHARE = 'project/shares/patch';
export const PROJECTS_DELETE_SHARE = 'project/shares/delete';
export const PROJECTS_BUY_SHARE = 'project/shares/buy';
export const PROJECTS_GET_TREE = 'project/fetchProjectTree';
export const PROJECTS_IMAGES = 'project/fetchProjectImages';
export const PROJECT_BY_ID = 'project/fetchProjectById';
export const CREATE_PROJECT = 'project/createProject';
export const PATCH_PROJECT = 'project/patchProject';
export const PROJECTS_FETCH_VILLAGE_HOUSE = 'project/fetchVillageHouse';

export interface IProjectPreview {
  id: string;
  title: string;
  mainImageId: string,
  description: string,
  investmentCharacteristics: IInvestmentCharacteristics,
  published?: boolean
}

export interface IProjectResponse {
  id: string;
  title: string;
  description: string,
  investmentCharacteristics: IInvestmentCharacteristics,
  published?: boolean,
  authorAuthUserId: string,
}

export interface ICreateProjectRequest {
  title: string
}

export interface IPatchProjectRequest {
  title?: string,
  description?: string,
  published?: boolean
}