import React, { FC, useState } from 'react';
import { useFindConstructionProgressEntriesQuery, useCreateConstructionProgressEntryMutation, useUpdateConstructionProgressEntryMutation, useDeleteConstructionProgressEntryMutation } from '@/clients/projects/progress/constructionProgressApi';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ConstructionProgressEntryResponse } from '@/clients/projects/progress/dto/response/ConstructionProgressEntryResponse';
import { UpsertConstructionProgressEntryRequest } from '@/clients/projects/progress/dto/request/UpsertConstructionProgressEntryRequest';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogDescription } from '@/components/ui/dialog';
import { Switch } from '@/components/ui/switch';
import { Trash2, Edit, Plus, Calendar, CheckCircle2, Clock, Save, X } from 'lucide-react';
import { UniversalFileUpload } from '@/components/common/FileUpload/UniversalFileUpload';
import { FileInfoPreview } from '@/clients/filemanagement/dto/FileInfoPreview';

export const EditProjectConstructionProgress: FC<{ projectId: string }> = ({ projectId }) => {
  const progressQuery = useWrappedRTKQuery(
    useFindConstructionProgressEntriesQuery({ 
      projectId,
      pageSize: 50,
      sortField: 'completionDate',
      sortDirection: 'ASC'
    })
  ).flatMap(it => it.data);

  return (
    <QueryHandler {...progressQuery} errorComponent={<EmptyProgressState projectId={projectId} />} emptyDataComponent={<EmptyProgressState projectId={projectId} />}>
      {entries => <EditProjectConstructionProgressContent projectId={projectId} entries={entries} />}
    </QueryHandler>
  );
};

const EditProjectConstructionProgressContent: FC<{ 
  projectId: string;
  entries: ConstructionProgressEntryResponse[];
}> = ({ projectId, entries }) => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <Card className="shadow-xl bg-gradient-to-br from-background to-muted/20 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Calendar className="w-6 h-6 text-primary-foreground" />
            </div>
            <div>
              <h3 className="text-2xl font-bold text-foreground">Управление этапами строительства</h3>
              <p className="text-muted-foreground mt-1">
                {entries.filter(e => e.completed).length} из {entries.length} этапов завершено
              </p>
            </div>
          </div>
          
          <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300">
                <Plus className="w-4 h-4" />
                Добавить этап
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <CreateProgressEntryForm 
                projectId={projectId}
                onSuccess={() => setIsCreateDialogOpen(false)}
              />
            </DialogContent>
          </Dialog>
        </div>
      </CardHeader>
      
      <CardContent className="p-6">
        {entries.length === 0 ? (
          <EmptyProgressState projectId={projectId} />
        ) : (
          <div className="space-y-4">
            {entries.map((entry, index) => (
              <EditProgressEntryItem 
                key={entry.id} 
                entry={entry}
                index={index + 1}
              />
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

const EmptyProgressState: FC<{ 
  projectId: string;
}> = ({ projectId }) => {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false);

  return (
    <>
      <div className="text-center py-12">
        <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/10 animate-pulse" />
          <Calendar className="w-10 h-10 text-muted-foreground relative z-10" />
        </div>
        <h4 className="text-lg font-semibold text-foreground mb-2">Нет этапов строительства</h4>
        <p className="text-muted-foreground mb-6">Добавьте первый этап, чтобы начать планирование проекта</p>
        
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg hover:shadow-xl transition-all duration-300">
              <Plus className="w-4 h-4" />
              Создать первый этап
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <CreateProgressEntryForm 
              projectId={projectId}
              onSuccess={() => setIsCreateDialogOpen(false)}
            />
          </DialogContent>
        </Dialog>
      </div>
    </>
  );
};

const EditProgressEntryItem: FC<{ 
  entry: ConstructionProgressEntryResponse;
  index: number;
}> = ({ entry, index }) => {
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  const [deleteEntry, { isLoading: isDeleting }] = useDeleteConstructionProgressEntryMutation();

  const handleDelete = async () => {
    if (!confirm('Вы уверены, что хотите удалить этот этап?')) return;
    
    try {
      await deleteEntry(entry.id).unwrap();
      console.log('Этап успешно удален');
    } catch (error) {
      console.error('Ошибка при удалении этапа:', error);
    }
  };

  const formatDate = (dateString: string): string => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <Card className={`
      transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5
      ${entry.completed 
        ? 'bg-gradient-to-r from-accent/20 to-accent/10 border-primary/20' 
        : 'bg-card hover:bg-accent/5'
      }
    `}>
      <CardContent className="p-4">
        <div className="flex items-start gap-4">
          {/* Номер этапа */}
          <div className={`
            w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold flex-shrink-0
            ${entry.completed 
              ? 'bg-primary text-primary-foreground' 
              : 'bg-muted text-muted-foreground'
            }
          `}>
            {index}
          </div>

          {/* Контент этапа */}
          <div className="flex-1">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h4 className="text-lg font-semibold text-foreground">{entry.title}</h4>
                  <Badge 
                    variant={entry.completed ? "default" : "secondary"}
                    className={`
                      px-2 py-1 text-xs font-medium
                      ${entry.completed 
                        ? 'bg-primary text-primary-foreground' 
                        : 'bg-muted text-muted-foreground'
                      }
                    `}
                  >
                    {entry.completed ? (
                      <>
                        <CheckCircle2 className="w-3 h-3 mr-1" />
                        Завершено
                      </>
                    ) : (
                      <>
                        <Clock className="w-3 h-3 mr-1" />
                        В процессе
                      </>
                    )}
                  </Badge>
                </div>
                
                <div className="flex items-center gap-2 text-muted-foreground text-sm">
                  <Calendar className="w-4 h-4" />
                  <span>Плановое завершение: {formatDate(entry.completionDate)}</span>
                </div>
              </div>

              {/* Действия */}
              <div className="flex items-center gap-2 flex-shrink-0">
                <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      variant="outline" 
                      size="sm"
                      className="gap-2 hover:bg-accent transition-colors"
                    >
                      <Edit className="w-3 h-3" />
                      Изменить
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-2xl">
                    <EditProgressEntryForm 
                      entry={entry}
                      onSuccess={() => setIsEditDialogOpen(false)}
                    />
                  </DialogContent>
                </Dialog>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={handleDelete}
                  disabled={isDeleting}
                  className="gap-2 hover:bg-destructive hover:text-destructive-foreground transition-colors"
                >
                  <Trash2 className="w-3 h-3" />
                  Удалить
                </Button>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

// Универсальная форма для создания и редактирования этапов
const ProgressEntryForm: FC<{
  projectId: string;
  entry?: ConstructionProgressEntryResponse; // undefined для создания, объект для редактирования
  onSuccess: () => void;
}> = ({ projectId, entry, onSuccess }) => {
  const isEditing = !!entry;
  
  const [formData, setFormData] = useState<UpsertConstructionProgressEntryRequest>({
    title: entry?.title || '',
    completionDate: entry?.completionDate || '',
    imageId: entry?.imageId || undefined,
    completed: entry?.completed || false
  });
  
  // Создаем FileInfoPreview из существующего imageId (для редактирования)
  const [stageImage, setStageImage] = useState<FileInfoPreview | null>(
    entry?.imageId ? { id: entry.imageId } : null
  );

  const [createEntry, { isLoading: isCreating }] = useCreateConstructionProgressEntryMutation();
  const [updateEntry, { isLoading: isUpdating }] = useUpdateConstructionProgressEntryMutation();
  
  const isLoading = isCreating || isUpdating;
  
  // Обработчик изменения изображения
  const handleImageChange = (files: FileInfoPreview[]) => {
    const image = files[0] || null;
    setStageImage(image);
    setFormData(prev => ({
      ...prev,
      imageId: image?.id
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.title || !formData.completionDate) {
      console.error('Заполните все обязательные поля');
      return;
    }

    try {
      if (isEditing) {
        await updateEntry({ 
          entryId: entry.id, 
          body: formData
        }).unwrap();
        console.log('Этап успешно обновлен');
      } else {
        await createEntry({ 
          projectId, 
          body: formData
        }).unwrap();
        console.log('Этап успешно создан');
      }
      
      onSuccess();
    } catch (error) {
      console.error(`Ошибка при ${isEditing ? 'обновлении' : 'создании'} этапа:`, error);
    }
  };

  // Генерируем уникальные ID для полей в зависимости от режима
  const fieldIdPrefix = isEditing ? 'edit-' : '';

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <DialogHeader>
        <DialogTitle className="text-xl font-semibold text-foreground">
          {isEditing ? 'Редактировать этап' : 'Создать новый этап'}
        </DialogTitle>
        <DialogDescription>
          {isEditing 
            ? 'Измените информацию о выбранном этапе строительства.' 
            : 'Заполните информацию о новом этапе строительства.'
          } Поля, отмеченные *, обязательны для заполнения.
        </DialogDescription>
      </DialogHeader>

      <div className="space-y-4">
        <div>
          <Label htmlFor={`${fieldIdPrefix}title`} className="text-sm font-medium text-foreground">
            Название этапа *
          </Label>
          <Input
            id={`${fieldIdPrefix}title`}
            value={formData.title}
            onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
            placeholder="Введите название этапа"
            className="mt-1"
            required
          />
        </div>

        <div>
          <Label htmlFor={`${fieldIdPrefix}completionDate`} className="text-sm font-medium text-foreground">
            Плановая дата завершения *
          </Label>
          <Input
            id={`${fieldIdPrefix}completionDate`}
            type="date"
            value={formData.completionDate}
            onChange={(e) => setFormData(prev => ({ ...prev, completionDate: e.target.value }))}
            className="mt-1"
            required
          />
        </div>

        <UniversalFileUpload
          maxFiles={1}
          accept="image/*"
          currentFiles={stageImage ? [stageImage] : []}
          onFilesChange={handleImageChange}
          uploadMode="form"
          label="Изображение этапа"
          placeholder={
            stageImage 
              ? "Заменить изображение" 
              : "Загрузить фотографию этапа"
          }
          maxSize={10 * 1024 * 1024} // 10MB
          showPreview={true}
          className=""
        />

        <div className="flex items-center gap-3">
          <Switch
            id={`${fieldIdPrefix}completed`}
            checked={formData.completed}
            onCheckedChange={(checked) => setFormData(prev => ({ ...prev, completed: checked }))}
          />
          <Label htmlFor={`${fieldIdPrefix}completed`} className="text-sm font-medium text-foreground">
            Этап завершен
          </Label>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-4 border-t">
        <Button
          type="submit"
          disabled={isLoading}
          className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground flex-1"
        >
          <Save className="w-4 h-4" />
          {isLoading 
            ? (isEditing ? 'Сохранение...' : 'Создание...') 
            : (isEditing ? 'Сохранить изменения' : 'Создать этап')
          }
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={onSuccess}
          className="gap-2"
        >
          <X className="w-4 h-4" />
          Отмена
        </Button>
      </div>
    </form>
  );
};

// Обертки для обратной совместимости и ясности
const CreateProgressEntryForm: FC<{
  projectId: string;
  onSuccess: () => void;
}> = ({ projectId, onSuccess }) => (
  <ProgressEntryForm projectId={projectId} onSuccess={onSuccess} />
);

const EditProgressEntryForm: FC<{
  entry: ConstructionProgressEntryResponse;
  onSuccess: () => void;
}> = ({ entry, onSuccess }) => (
  <ProgressEntryForm projectId="" entry={entry} onSuccess={onSuccess} />
);