import {createAsyncThunk} from "@reduxjs/toolkit";
import {projectsApi} from "../../services/api/projectsApi";
import {PORTFOLIO_SHARES_FETCH_LIST} from "./types";
import {portfoliosApi} from "../../services/api/portfolioApi";
import {IProjectShareFilter} from "../projects/root/types";

export const fetchPortfolioShares = createAsyncThunk(PORTFOLIO_SHARES_FETCH_LIST, async (filter: IProjectShareFilter) => {
    const response = await portfoliosApi.getSharesList(filter);
    return response;
});
