import { FC } from 'react';
import { FileCheck2 } from 'lucide-react';
import {
  DocumentType,
  ProjectStepType,
  useFindAllProjectDocumentTemplatesQuery
} from '@/clients/projects/steps';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { BaseTemplateUploader } from '../../../shared/BaseTemplateUploader';

interface ActTemplateUploaderProps {
  stepId: string;
  projectId: string;
  trancheId: string;
  trancheName: string;
}

/**
 * Компонент для загрузки шаблонов актов приема-передачи для конкретного транша
 */
export const ActTemplateUploader: FC<ActTemplateUploaderProps> = ({
  stepId,
  projectId,
  trancheId,
  trancheName
}) => {
  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      documentType: DocumentType.ACT,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <QueryHandler {...templatesQuery}>
      {templatesData => (
        <BaseTemplateUploader
          stepId={stepId}
          projectId={projectId}
          stepType={ProjectStepType.TRANCHE_GROUP}
          templates={templatesData.data}
          documentType={DocumentType.ACT}
          title={`Шаблоны актов: ${trancheName}`}
          icon={FileCheck2}
          trancheId={trancheId}
          borderColor='border-l-primary'
          iconColor='text-primary'
          uploadButtonColor='bg-primary text-primary-foreground'
          recommendationText='Система подобрала шаблоны актов из других траншей. Они будут использоваться по умолчанию, если вы не загрузите свои.'
          tipText='Если подобранный шаблон подходит, можно ничего не загружать. Загружайте свой файл только если хотите его заменить.'
          recommendationSource='из другого транша'
        />
      )}
    </QueryHandler>
  );
};
