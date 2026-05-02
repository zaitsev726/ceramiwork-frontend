import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';
import { InvestmentShareStatus } from '../data/InvestmentShareStatus';
import { ParticipationType } from '../data/ParticipationType';

/**
 * Предпросмотр инвестиционной доли
 */
export interface InvestmentShareViewPreview {
  /** Идентификатор инвестиционной доли */
  id: string;

  /** Публичный идентификатор доли */
  publicId: number;

  /** Размер инвестиционной доли */
  amount: number;

  /** Идентификатор этапа 'Сбора средств' проекта */
  stepId: string;

  /** Данные участника доли */
  participant: {
    /** Идентификатор участника */
    id: string;
    /** Имя участника */
    name: string;
    /** Email участника */
    email: string;
    /** Тип участия (физлицо/юрлицо) */
    participationType: ParticipationType;
  };

  /** Статус */
  status: InvestmentShareStatus;

  /** Файл документа участника инвестиционной доли */
  document?: DocumentViewPreview;
}