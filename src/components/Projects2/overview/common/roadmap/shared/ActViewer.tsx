import { FC } from 'react';
import { Building2, User } from 'lucide-react';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import {
  DocumentType,
  ProjectDocumentTemplateViewPreview,
  useFindAllProjectDocumentTemplatesQuery
} from '@/clients/projects/steps';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';

interface ActViewerProps {
  /** ID траншевой группы */
  stepId: string;
  /** ID транша */
  trancheId: string;
  /** ID проекта для получения шаблонов */
  projectId: string;
}

/**
 * Компонент для просмотра шаблонов актов приема-передачи транша.
 * Отображает прикрепленные администратором шаблоны актов в компактном виде
 */
export const ActViewer: FC<ActViewerProps> = ({ stepId, trancheId, projectId }) => {
  const query = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      stepId,
      documentType: DocumentType.ACT,
      pageNum: 0,
      pageSize: 100
    })
  );

  const getParticipantTypeIcon = (participantType: string) => {
    if (participantType === 'INDIVIDUAL') {
      return <User className='h-4 w-4 text-accent' />;
    }
    return <Building2 className='h-4 w-4 text-primary' />;
  };

  const getParticipantTypeLabel = (participantType: string) => {
    return participantType === 'INDIVIDUAL' ? 'Физическое лицо' : 'Юридическое лицо';
  };

  return (
    <QueryHandler {...query}>
      {response => {
        // Фильтруем только шаблоны актов для данного транша
        const actTemplates = response.data.filter(
          (t: ProjectDocumentTemplateViewPreview) => t.trancheId === trancheId
        );

        if (actTemplates.length === 0) {
          return (
            <div className='p-4 bg-muted/30 border border-dashed border-border rounded-lg'>
              <p className='text-sm text-muted-foreground text-center'>
                Шаблоны актов не загружены
              </p>
            </div>
          );
        }

        return (
          <div className='space-y-3'>
            <p className='text-xs font-semibold text-accent-foreground uppercase tracking-wide'>
              Шаблоны актов приема-передачи
            </p>
            <div className='grid grid-cols-1 lg:grid-cols-2 gap-3'>
              {actTemplates.map((template: ProjectDocumentTemplateViewPreview) => (
                <div
                  key={template.fileInfo.id}
                  className='flex items-center justify-between gap-3 p-4 bg-gradient-to-r from-accent/20 to-accent/10 border-l-4 border-l-accent rounded-lg hover:shadow-lg hover:from-accent/30 hover:to-accent/15 transition-all duration-300'>
                  <div className='flex items-center gap-3 flex-1 min-w-0'>
                    {getParticipantTypeIcon(template.participationType)}
                    <div className='flex-1 min-w-0'>
                      <p className='text-sm font-semibold text-foreground truncate'>
                        {template.fileInfo.filenameData?.name}.
                        {template.fileInfo.filenameData?.extension}
                      </p>
                      <p className='text-xs text-muted-foreground font-medium'>
                        {getParticipantTypeLabel(template.participationType)}
                      </p>
                    </div>
                  </div>
                  <FilePreviewButton
                    fileId={template.fileInfo.id}
                    fileName={`${template.fileInfo.filenameData?.name}.${template.fileInfo.filenameData?.extension}`}
                    iconOnly
                    size='sm'
                    variant='ghost'
                    className='flex-shrink-0 hover:bg-accent hover:text-accent-foreground'
                  />
                </div>
              ))}
            </div>
          </div>
        );
      }}
    </QueryHandler>
  );
};
