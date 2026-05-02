import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import {
  getUserNew,
  login,
  refreshToken,
  registration,
  updateUserCommon
} from './actions';
import { AuthUserPreviewPayload, IAuthState, Roles, UserStatus } from './types';
import { EmailType } from '../profile/types';

const initAuthUserPreview: AuthUserPreviewPayload = {
  userId: '',
  roles: Roles.GUEST,
  phoneNumber: '',
  email: '',
  referralLink: '',
  status: UserStatus.ACTIVE,
  emailConfirmationStatus: EmailType.UNCONFIRMED
};

const initialAuth: IAuthState = {
  token: '',
  refreshToken: '',
  emailToken: null,
  authUserPreview: initAuthUserPreview,
};

const authSlice = createSlice({
  name: 'auth',
  initialState: initialAuth,
  reducers: {
    setToken(state, { payload }) {
      state.token = payload.token;
    },
    dropState(state) {
      state = initialAuth;
    },
    setEmailToken(state, { payload }) {
      state.emailToken = payload;
    },
    setTokensAfterRefresh(state, { payload }) {
      state.token = payload?.accessToken;
      state.refreshToken = payload?.refreshToken;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(registration.fulfilled, (state, { payload }) => {
        state.authUserPreview = payload?.authUserPreview;
        state.token = payload.accessToken;
        state.refreshToken = payload.refreshToken;
      })
      .addCase(login.fulfilled, (state, { payload }) => {
        state.token = payload.accessToken;
        state.refreshToken = payload.refreshToken;
        state.authUserPreview.userId = payload.userId;
      })
      .addCase(refreshToken.fulfilled, (state, { payload }) => {
        state.token = payload?.accessToken;
        state.refreshToken = payload?.refreshToken;
      })
      .addCase(getUserNew.fulfilled, (state, { payload }) => {
        state.authUserPreview = payload;
      })
      .addCase(
        updateUserCommon.fulfilled,
        (state, action: PayloadAction<AuthUserPreviewPayload>) => {
          state.authUserPreview = action?.payload;
        }
      );
  }
});

export const { setToken, dropState, setEmailToken, setTokensAfterRefresh } = authSlice.actions;
export default authSlice.reducer;
