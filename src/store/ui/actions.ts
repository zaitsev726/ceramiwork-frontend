import { createAsyncThunk } from '@reduxjs/toolkit';
import { UI_REGIONS } from './types';
import { administrationApi } from 'services/api/administrationApi';

export const regions = createAsyncThunk(UI_REGIONS, async () => {
  const response = await administrationApi.regions();
  return response;
});
