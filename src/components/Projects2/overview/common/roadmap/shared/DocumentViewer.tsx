import { FC } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { FileText, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { DocumentViewPreview } from '@/clients/documentmanagement/root/dto/DocumentViewPreview';
import { DocumentType, ProjectDocumentTemplateViewPreview } from '@/clients/projects/steps';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';
import { getDocumentTypeLabel } from '@/clients/projects/steps/dto/data/DocumentType';

interface DocumentViewerProps {
  documents?: DocumentViewPreview[];
  templates?: ProjectDocumentTemplateViewPreview[];
  showTemplates: boolean;
  simplifiedView?: boolean;
}

/**
 * Компонент для просмотра документов и шаблонов
 * Показывает список документов с возможностью скачивания/просмотра
 */
export const DocumentViewer: FC<DocumentViewerProps> = ({ 
  documents = [], 
  templates = [], 
  showTemplates,
  simplifiedView = false
}) => {
  const formatDate = (dateString: string) => {
    return new Intl.DateTimeFormat('ru-RU', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(dateString));
  };

  const getParticipationTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      INDIVIDUAL: 'Физ. лицо',
      LEGAL: 'Юр. лицо',
    };
    return labels[type] || type;
  };

  // Group templates by documentType to show pairs (INDIVIDUAL + LEGAL)
  const groupedTemplates = templates.reduce((acc, template) => {
    const key = template.documentType;
    if (!acc[key]) {
      acc[key] = [];
    }
    acc[key].push(template);
    return acc;
  }, {} as Record<DocumentType, ProjectDocumentTemplateViewPreview[]>);

  const hasContent = documents.length > 0 || (showTemplates && templates.length > 0);

  if (!hasContent) {
    return (
      <Card className="bg-muted/50">
        <CardContent className="py-8">
          <p className="text-center text-muted-foreground">
            Документы отсутствуют
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      {/* Документы */}
      {documents.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Документы
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {documents.map((doc) => (
                <div
                  key={doc.fileId}
                  className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-accent transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-foreground">
                        {doc.fileNameData.name}.{doc.fileNameData.extension}
                      </span>
                      <Badge variant="outline">№{doc.publicId}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                      Создан: {formatDate(doc.timeGenerated)}
                    </p>
                    {doc.participants && doc.participants.length > 0 && (
                      <p className="text-sm text-muted-foreground">
                        Участников: {doc.participants.length}
                      </p>
                    )}
                  </div>
                  <div className="flex gap-2">
                    {doc.externalUrl && (
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => window.open(doc.externalUrl, '_blank')}
                      >
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Открыть
                      </Button>
                    )}
                    <FilePreviewButton
                      fileId={doc.fileId}
                      fileName={`${doc.fileNameData.name}.${doc.fileNameData.extension}`}
                      size="sm"
                      variant="outline"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Шаблоны */}
      {showTemplates && templates.length > 0 && (
        simplifiedView ? (
          <div className="space-y-2">
            {Object.entries(groupedTemplates).map(([documentType, groupTemplates]) => (
              <div key={documentType}>
                <h3 className="text-base font-semibold text-foreground mb-3 flex items-center gap-2">
                  <FileText className="h-4 w-4" />
                  {getDocumentTypeLabel(documentType as DocumentType)}
                  <Badge variant="outline" className="text-xs">Шаблон</Badge>
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {groupTemplates.map((template) => (
                    <div
                      key={template.fileInfo.id}
                      className="flex items-center justify-between p-3 border border-border rounded-lg bg-card hover:bg-accent transition-colors"
                    >
                      <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Badge variant="secondary" className="text-xs shrink-0">
                          {getParticipationTypeLabel(template.participationType)}
                        </Badge>
                        <span className="text-sm text-foreground truncate">
                          {template.fileInfo.filenameData?.name}
                        </span>
                      </div>
                      <FilePreviewButton
                        fileId={template.fileInfo.id}
                        fileName={template.fileInfo.filenameData 
                          ? `${template.fileInfo.filenameData.name}.${template.fileInfo.filenameData.extension}`
                          : 'Файл'}
                        size="sm"
                        variant="ghost"
                        iconOnly
                      />
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-lg font-semibold text-foreground flex items-center gap-2">
                <FileText className="h-5 w-5 text-muted-foreground" />
                Шаблоны документов
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {Object.entries(groupedTemplates).map(([documentType, groupTemplates]) => (
                  <div key={documentType} className="border border-border rounded-lg p-3 bg-muted/30">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <FileText className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-sm text-foreground">{getDocumentTypeLabel(documentType as DocumentType)}</span>
                        <Badge variant="outline" className="text-xs">Шаблон</Badge>
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                      {groupTemplates.map((template) => (
                        <div
                          key={template.fileInfo.id}
                          className="flex items-center justify-between p-2 border border-border/50 rounded bg-background/50"
                        >
                          <div className="flex items-center gap-2 flex-1 min-w-0">
                            <Badge variant="secondary" className="text-xs shrink-0">
                              {getParticipationTypeLabel(template.participationType)}
                            </Badge>
                            <span className="text-xs text-muted-foreground truncate">
                              {template.fileInfo.filenameData?.name}
                            </span>
                          </div>
                          <FilePreviewButton
                            fileId={template.fileInfo.id}
                            fileName={template.fileInfo.filenameData 
                              ? `${template.fileInfo.filenameData.name}.${template.fileInfo.filenameData.extension}`
                              : 'Файл'}
                            size="sm"
                            variant="ghost"
                            iconOnly
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      )}
    </div>
  );
};
