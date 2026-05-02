import { createAsyncThunk } from '@reduxjs/toolkit';
import {FileResponse, filesApi} from 'services/api/filesApi';

export const FILES_UPLOAD = 'files/upload';

export const uploadFile = createAsyncThunk<FileResponse, FormData>(
  FILES_UPLOAD,
  async (formData) => {
    return await filesApi.uploadFile(formData);
  }
); 