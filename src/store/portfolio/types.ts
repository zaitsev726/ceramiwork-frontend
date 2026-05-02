import {IProjectSharePreview} from "../projects/root/types";

export const PORTFOLIO_SHARES_FETCH_LIST = 'portfolio/fetchSharesList';

export interface IShareInPortfolioItem {
    id: string;
    number: string,
    price: number,
    fileId: string,
    status: string,
    projectTitle: string;
    projectImageId: string
}

export interface IPortfolioState {
    shares: IProjectSharePreview[];
}