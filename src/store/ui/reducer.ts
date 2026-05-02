import {PayloadAction, createSlice} from '@reduxjs/toolkit';
import {INotification, IUIState, PartnerType} from './types';
import {regions} from './actions';

const initialUI: IUIState = {
    isGuest: true,
    isProToggle: false,
    isHideOverflow: false,
    regionList: [],
    regionMap: [],
    regionFilters: [],
    notifications: [],
    partnerType: PartnerType.OTHER,
    isShowConfirmationModal: false,
    confirmationModalAction: null,
    representatives: [],
    isSpinnerShow: false
};

export const uiSlice = createSlice({
    name: 'ui',
    initialState: initialUI,
    reducers: {
        guestToggle(state) {
            state.isGuest = !state.isGuest;
        },
        setNotification(state, action: PayloadAction<INotification>) {
            state.notifications.push(action.payload);
        },
        removeNotification(state, action: PayloadAction<number>) {
            state.notifications = state.notifications.filter(item => item.id !== action.payload);
        },
        setPartnerType(state, action: PayloadAction<string>) {
            state.partnerType = action.payload as PartnerType;
        },
        setConfirmationModalActive(state) {
            state.isShowConfirmationModal = true;
        },
        setConfirmationModalAction(state, action) {
            state.confirmationModalAction = action.payload;
        },
        resetConfirmationModalActive(state) {
            state.confirmationModalAction = null;
            state.isShowConfirmationModal = false;
        },
        showSpinner(state) {
            //state.isSpinnerShow = true;
        },
        hideSpinner(state) {
            //state.isSpinnerShow = false;
        }
    },
    extraReducers: builder => {
        builder.addCase(regions.fulfilled, (state, action: PayloadAction<any>) => {
            state.regionList = action.payload.data;
            const regionMap = {};
            action.payload.data.map(regions => {
                regionMap[regions.region] = regions.value;
            });

            const regionFilters = action.payload.data.map(regions => {
                return {
                    name: regions.value,
                    value: regions.region
                };
            });
            state.regionFilters = regionFilters;
            state.regionMap = regionMap;
        });
    }
});

export const {
    guestToggle,
    setNotification,
    setConfirmationModalActive,
    setConfirmationModalAction,
    resetConfirmationModalActive,
    showSpinner,
    hideSpinner
} = uiSlice.actions;

export default uiSlice.reducer;
