import { API_ROUTES } from 'config';
import { request } from './api';
import {FileResponse, IFileInfoPreview} from "../../store/files/types";

export const filesApi = {
  getFileUrl: (fileId: string) =>
    request.get<FileResponse>(API_ROUTES.files.getFileUrl.replace('{fileId}', fileId)),
  uploadFile: (formData: FormData) =>
    request.post<IFileInfoPreview>(API_ROUTES.files.upload, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    }),
};
