import { createReducer } from '@reduxjs/toolkit';
import { uploadFile } from './actions';

interface IFilesState {
  upload: {
    loading: boolean;
    error: string | null;
    data: any | null;
  };
}

const initialState: IFilesState = {
  upload: {
    loading: false,
    error: null,
    data: null,
  },
};

export const filesReducer = createReducer(initialState, builder => {
  builder
    .addCase(uploadFile.pending, state => {
      state.upload.loading = true;
      state.upload.error = null;
      state.upload.data = null;
    })
    .addCase(uploadFile.fulfilled, (state, action) => {
      state.upload.loading = false;
      state.upload.data = action.payload;
    })
    .addCase(uploadFile.rejected, (state, action) => {
      state.upload.loading = false;
      state.upload.error = action.error.message || 'Failed to upload file';
    });
}); 