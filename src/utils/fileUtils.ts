import { FileContentResponse } from '../clients/filemanagement/dto/FileContentResponse';

/**
 * Преобразует MIME-тип файла в соответствующее расширение
 * @param mimeType MIME-тип файла
 * @returns расширение файла с точкой в начале или пустую строку, если тип неизвестен
 */
export const getFileExtensionFromMimeType = (mimeType: string): string => {
  if (!mimeType) return '';

  const mimeTypeMap: Record<string, string> = {
    'application/pdf': 'pdf',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document': 'docx',
    'application/msword': 'doc',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': 'xlsx',
    'application/vnd.ms-excel': 'xls',
    'application/vnd.openxmlformats-officedocument.presentationml.presentation': 'pptx',
    'application/vnd.ms-powerpoint': 'ppt',
    'image/jpeg': 'jpg',
    'image/png': 'png',
    'image/gif': 'gif',
    'image/svg+xml': 'svg',
    'text/plain': 'txt',
    'text/html': 'html',
    'text/css': 'css',
    'text/javascript': 'js'
  };

  return mimeTypeMap[mimeType] || 'pdf';
};

export function isImageExtension(extension: string): boolean {
  const imageExtensions = ['jpg', 'jpeg', 'png', 'gif', 'svg'];
  return imageExtensions.includes(extension.toLowerCase());
}

export const createFileUrl = (fileContent: FileContentResponse) => {
  const byteArray = new Uint8Array(fileContent.data);
  const blob = new Blob([byteArray], { type: fileContent.mimeType });
  return URL.createObjectURL(blob);
};
