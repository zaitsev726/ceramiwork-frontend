import { FC, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from '@/components/ui/select';
import { Check, Loader2, LucideIcon, Sparkles, Upload, X } from 'lucide-react';
import {
  DocumentType,
  ParticipationType,
  ProjectDocumentTemplateViewPreview,
  ProjectStepType,
  useDeleteProjectDocumentTemplateMutation,
  useUpsertProjectDocumentTemplateMutation
} from '@/clients/projects/steps';
import { useUploadFileMutation } from '@/clients/filemanagement/filesApi';
import { Alert, AlertDescription } from '@/components/ui/alerts';
import { FilePreviewButton } from '@/components/common/File/FilePreviewButton';

interface BaseTemplateUploaderProps {
  stepId: string;
  projectId: string;
  stepType: ProjectStepType;
  templates: ProjectDocumentTemplateViewPreview[];
  documentType: DocumentType;
  title: string;
  icon: LucideIcon;
  trancheId?: string;
  borderColor?: string;
  iconColor?: string;
  uploadButtonColor?: string;
  recommendationText?: string;
  tipText?: string;
  emptyText?: string;
  recommendationSource?: string;
}

/**
 * Базовый переиспользуемый компонент для загрузки шаблонов документов
 */
export const BaseTemplateUploader: FC<BaseTemplateUploaderProps> = ({
  stepId,
  projectId,
  stepType,
  templates,
  documentType,
  title,
  icon: Icon,
  trancheId,
  borderColor = 'border-l-primary',
  iconColor = 'text-primary',
  uploadButtonColor = 'bg-primary text-primary-foreground',
  recommendationText = 'Система автоматически подобрала подходящие шаблоны из других этапов. Они будут использоваться по умолчанию, если вы не загрузите свои.',
  tipText = 'Если подобранный шаблон вам подходит, можно ничего не загружать. Загружайте свой файл только если хотите его заменить.',
  emptyText = 'Все шаблоны для этого этапа загружены',
  recommendationSource = 'из другого этапа'
}) => {
  const [uploadFile, { isLoading: isUploadingFile }] = useUploadFileMutation();
  const [uploadTemplate, { isLoading: isUploadingTemplate }] =
    useUpsertProjectDocumentTemplateMutation();
  const [deleteTemplate, { isLoading: isDeleting }] = useDeleteProjectDocumentTemplateMutation();
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [participationType, setParticipationType] = useState<ParticipationType>(
    ParticipationType.INDIVIDUAL
  );

  const isUploading = isUploadingFile || isUploadingTemplate;

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    try {
      const uploadedFileResponse = await uploadFile(selectedFile).unwrap();

      await uploadTemplate({
        fileId: uploadedFileResponse.id,
        documentType,
        stepType,
        projectId,
        stepId,
        participationType,
        ...(trancheId && { trancheId })
      }).unwrap();

      setSelectedFile(null);
    } catch (error) {
      console.error(`Ошибка при загрузке шаблона (${documentType}):`, error);
    }
  };

  const handleDelete = async (fileId: string) => {
    try {
      await deleteTemplate(fileId).unwrap();
    } catch (error) {
      console.error('Ошибка при удалении шаблона:', error);
    }
  };

  const currentStepTemplates = templates.filter(t =>
    trancheId ? t.trancheId === trancheId : t.stepId === stepId
  );
  const recommendedTemplates = templates.filter(t =>
    trancheId ? t.trancheId !== trancheId : t.stepId !== stepId
  );

  const hasCurrentIndividualTemplate = currentStepTemplates.some(
    t => t.participationType === 'INDIVIDUAL'
  );
  const hasCurrentLegalTemplate = currentStepTemplates.some(t => t.participationType === 'LEGAL');

  const recommendedIndividualTemplate = !hasCurrentIndividualTemplate
    ? recommendedTemplates.find(t => t.participationType === 'INDIVIDUAL')
    : null;
  const recommendedLegalTemplate = !hasCurrentLegalTemplate
    ? recommendedTemplates.find(t => t.participationType === 'LEGAL')
    : null;

  return (
    <Card className={`border-l-4 ${borderColor}`}>
      <CardHeader>
        <CardTitle className='text-lg font-semibold text-foreground flex items-center gap-2'>
          <Icon className={`h-5 w-5 ${iconColor}`} />
          {title}
        </CardTitle>
      </CardHeader>
      <CardContent className='space-y-4'>
        {(recommendedIndividualTemplate || recommendedLegalTemplate) && (
          <Alert className='bg-accent/10 border-accent'>
            <Sparkles className='h-4 w-4 text-accent-foreground' />
            <AlertDescription className='text-accent-foreground'>
              {recommendationText}
            </AlertDescription>
          </Alert>
        )}

        {currentStepTemplates.length > 0 && (
          <div className='space-y-2'>
            <div className='flex items-center gap-2 mb-2'>
              <Check className={`h-4 w-4 ${iconColor}`} />
              <span className='text-sm font-semibold text-foreground'>Ваши шаблоны</span>
            </div>
            {currentStepTemplates.map(template => (
              <div
                key={template.fileInfo.id}
                className={`flex items-center justify-between p-3 border-2 ${borderColor.replace('border-l-', 'border-')}/20 rounded-lg ${borderColor.replace('border-l-', 'bg-')}/5 shadow-sm`}>
                <div className='flex items-center gap-2 flex-1'>
                  <Icon className={`h-4 w-4 ${iconColor}`} />
                  <span className='text-sm font-semibold text-foreground'>
                    {template.participationType === 'INDIVIDUAL' ? 'Физ. лицо' : 'Юр. лицо'}
                  </span>
                  <span className='text-sm text-muted-foreground truncate'>
                    {template.fileInfo.filenameData?.name}.
                    {template.fileInfo.filenameData?.extension}
                  </span>
                </div>
                <div className='flex items-center gap-2'>
                  <FilePreviewButton
                    fileId={template.fileInfo.id}
                    fileName={`${template.fileInfo.filenameData?.name}.${template.fileInfo.filenameData?.extension}`}
                    iconOnly
                    size='sm'
                    variant='ghost'
                    className={`hover:${borderColor.replace('border-l-', 'bg-')}/10`}
                  />
                  <Button
                    variant='ghost'
                    size='sm'
                    onClick={() => handleDelete(template.fileInfo.id)}
                    disabled={isDeleting}
                    className='hover:bg-destructive hover:text-destructive-foreground'>
                    <X className='h-4 w-4' />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {(recommendedIndividualTemplate || recommendedLegalTemplate) && (
          <div className='space-y-2'>
            <div className='flex items-center gap-2 mb-2'>
              <Sparkles className='h-4 w-4 text-accent-foreground' />
              <span className='text-sm font-semibold text-foreground'>
                Будут использованы по умолчанию
              </span>
            </div>
            {[recommendedIndividualTemplate, recommendedLegalTemplate]
              .filter((t): t is ProjectDocumentTemplateViewPreview => t !== undefined && t !== null)
              .map(template => (
                <div
                  key={template.fileInfo.id}
                  className='flex items-center justify-between p-3 border border-dashed border-accent/50 rounded-lg bg-accent/5'>
                  <div className='flex items-center gap-2 flex-1'>
                    <Sparkles className='h-4 w-4 text-accent-foreground' />
                    <span className='text-sm font-medium text-foreground'>
                      {template.participationType === 'INDIVIDUAL' ? 'Физ. лицо' : 'Юр. лицо'}
                    </span>
                    <span className='text-sm text-muted-foreground truncate'>
                      {template.fileInfo.filenameData?.name}.
                      {template.fileInfo.filenameData?.extension}
                    </span>
                    <span className='text-xs text-accent-foreground bg-accent/20 px-2 py-0.5 rounded'>
                      {recommendationSource}
                    </span>
                  </div>
                  <div className='flex items-center gap-2'>
                    <FilePreviewButton
                      fileId={template.fileInfo.id}
                      fileName={`${template.fileInfo.filenameData?.name}.${template.fileInfo.filenameData?.extension}`}
                      iconOnly
                      size='sm'
                      variant='ghost'
                      className='hover:bg-accent/10'
                    />
                  </div>
                </div>
              ))}
          </div>
        )}

        {(!hasCurrentIndividualTemplate || !hasCurrentLegalTemplate) && (
          <div className='space-y-3 p-4 border border-dashed border-border rounded-lg bg-muted/20'>
            {(recommendedIndividualTemplate || recommendedLegalTemplate) && (
              <div className='mb-3 p-3 bg-accent/10 border border-accent/30 rounded-md'>
                <p className='text-sm text-foreground'>
                  💡 <strong>Совет:</strong> {tipText}
                </p>
              </div>
            )}
            <div className='space-y-2'>
              <Label className='text-foreground font-medium'>Тип участника</Label>
              <Select
                value={participationType}
                onValueChange={v => setParticipationType(v as ParticipationType)}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value='INDIVIDUAL' disabled={hasCurrentIndividualTemplate}>
                    Физическое лицо
                    {hasCurrentIndividualTemplate && ' (загружено)'}
                    {!hasCurrentIndividualTemplate &&
                      recommendedIndividualTemplate &&
                      ' (есть рекомендация)'}
                  </SelectItem>
                  <SelectItem value='LEGAL' disabled={hasCurrentLegalTemplate}>
                    Юридическое лицо
                    {hasCurrentLegalTemplate && ' (загружено)'}
                    {!hasCurrentLegalTemplate && recommendedLegalTemplate && ' (есть рекомендация)'}
                  </SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className='space-y-2'>
              <Label
                htmlFor={`template-file-${documentType}`}
                className='text-foreground font-medium'>
                Файл шаблона
              </Label>
              <Input
                id={`template-file-${documentType}`}
                type='file'
                accept='.pdf,.doc,.docx'
                onChange={handleFileSelect}
              />
              {selectedFile && (
                <p className='text-sm text-muted-foreground'>Выбран: {selectedFile.name}</p>
              )}
            </div>

            <Button
              onClick={handleUpload}
              disabled={!selectedFile || isUploading}
              className={`w-full ${uploadButtonColor}`}>
              {isUploading ? (
                <>
                  <Loader2 className='h-4 w-4 mr-2 animate-spin' />
                  Загрузка...
                </>
              ) : (
                <>
                  <Upload className='h-4 w-4 mr-2' />
                  {(participationType === 'INDIVIDUAL' && recommendedIndividualTemplate) ||
                  (participationType === 'LEGAL' && recommendedLegalTemplate)
                    ? 'Заменить рекомендованный шаблон'
                    : 'Загрузить шаблон'}
                </>
              )}
            </Button>
          </div>
        )}

        {hasCurrentIndividualTemplate &&
          hasCurrentLegalTemplate &&
          !recommendedIndividualTemplate &&
          !recommendedLegalTemplate && (
            <p className='text-sm text-center text-muted-foreground py-4'>{emptyText}</p>
          )}
      </CardContent>
    </Card>
  );
};
