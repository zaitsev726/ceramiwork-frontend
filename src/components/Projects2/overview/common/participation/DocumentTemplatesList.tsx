import { FC, useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { FileText } from 'lucide-react';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import { QueryHandler } from '@/components/common/DataQuery';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import {
  DocumentType,
  ParticipationType,
  useFindAllProjectDocumentTemplatesQuery
} from '@/clients/projects/steps';
import { getDocumentTypeLabel } from '@/clients/projects/steps/dto/data/DocumentType';

interface DocumentTemplatesListProps {
  projectId: string;
  participationType: ParticipationType;
  scrollHeight?: string;
}

/**
 * Компонент списка шаблонов документов для участия в проекте
 */
export const DocumentTemplatesList: FC<DocumentTemplatesListProps> = ({
  projectId,
  participationType,
  scrollHeight = 'h-[350px]'
}) => {
  const [selectedDocId, setSelectedDocId] = useState<string | null>(null);

  const templatesQuery = useWrappedRTKQuery(
    useFindAllProjectDocumentTemplatesQuery({
      projectId,
      documentType: DocumentType.MAIN_DOCUMENT,
      pageNum: 0,
      pageSize: 100
    })
  );

  return (
    <div className='space-y-3'>
      <h3 className='text-lg font-semibold text-foreground flex items-center gap-2'>
        <FileText className='h-5 w-5 text-primary' />
        Необходимые документы
      </h3>

      <QueryHandler {...templatesQuery}>
        {templatesData => {
          const templates = templatesData.data.filter(
            t => t.participationType === participationType
          );

          if (templates.length === 0) {
            return (
              <Card className='bg-muted/50'>
                <CardContent className='py-8'>
                  <p className='text-center text-muted-foreground'>Документы пока не загружены</p>
                </CardContent>
              </Card>
            );
          }

          return (
            <ScrollArea className={`${scrollHeight} pr-4`}>
              <div className='space-y-3'>
                {templates.map(template => (
                  <Card
                    key={template.fileInfo.id}
                    className={`transition-all duration-300 hover:shadow-lg cursor-pointer border-l-4 ${
                      selectedDocId === template.fileInfo.id
                        ? 'border-l-primary shadow-md bg-accent/5'
                        : 'border-l-transparent hover:border-l-accent'
                    }`}
                    onClick={() => setSelectedDocId(template.fileInfo.id)}>
                    <CardContent className='p-4'>
                      <div className='flex items-start justify-between gap-3'>
                        <div className='flex-1 min-w-0'>
                          <div className='flex items-center gap-2 mb-2'>
                            <FileText className='h-4 w-4 text-primary shrink-0' />
                            <span className='font-semibold text-foreground truncate'>
                              {template.fileInfo.filenameData?.name || 'Документ'}
                            </span>
                          </div>
                          <div className='flex items-center gap-2'>
                            <Badge variant='outline' className='text-xs'>
                              {getDocumentTypeLabel(template.documentType)}
                            </Badge>
                            <Badge variant='secondary' className='text-xs'>
                              Шаблон
                            </Badge>
                          </div>
                        </div>
                        <FilePreviewButton
                          fileId={template.fileInfo.id}
                          fileName={
                            template.fileInfo.filenameData
                              ? `${template.fileInfo.filenameData.name}.${template.fileInfo.filenameData.extension}`
                              : 'Файл'
                          }
                          size='sm'
                          variant='outline'
                          iconOnly
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </ScrollArea>
          );
        }}
      </QueryHandler>
    </div>
  );
};
