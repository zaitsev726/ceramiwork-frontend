import {IProjectsState} from "../projects/root/types";
import {createSlice} from "@reduxjs/toolkit";

import {IPortfolioState} from "./types";
import {fetchPortfolioShares} from "./actions";

const initialPortfolio: IPortfolioState = {
    shares: []
};

const portfolioSlice = createSlice({
    name: 'portfolio',
    initialState: initialPortfolio,
    reducers: {},
    extraReducers: builder => {
        builder
            .addCase(fetchPortfolioShares.fulfilled, (state, { payload }) => {
                console.log(payload)
                state.shares = payload?.data;

            });
    }
});

export const {} = portfolioSlice.actions;

export default portfolioSlice.reducer;
