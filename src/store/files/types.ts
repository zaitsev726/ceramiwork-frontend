export interface IFilesState {
  upload: {
    loading: boolean;
    error: string | null;
    data: any | null;
  };
}

export interface IFileInfoPreview {
  id: string;
  filenameData: IFileNameData;
}

export interface IFileNameData {
  name: string,
  extension: string;
}

export interface FileResponse {
  fileUrl: string;
  filenameData: {
    name: string;
    extension: string;
  };
}