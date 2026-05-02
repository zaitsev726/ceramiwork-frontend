/**
 * Типы шаблонов документов проекта
 */
export enum DocumentType {
  /** Основной документ */
  MAIN_DOCUMENT = 'MAIN_DOCUMENT',

  /**
   * Счет.
   */
  BILL = 'BILL',

  /**
   * Акт приема.
   */
  ACT = 'ACT'
}

export const getDocumentTypeLabel = (type: DocumentType) => {
  const labels: Record<DocumentType, string> = {
    [DocumentType.MAIN_DOCUMENT]: 'Основной документ',
    [DocumentType.BILL]: 'Счет',
    [DocumentType.ACT]: 'Акт приема',
  };
  return labels[type];
};