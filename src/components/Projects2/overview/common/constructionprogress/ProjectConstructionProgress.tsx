import React, { FC, useState } from 'react';
import { useFindConstructionProgressEntriesQuery } from '@/clients/projects/progress/constructionProgressApi';
import { useWrappedRTKQuery } from '@/utils/rtk/WrappedQueryResult';
import { QueryHandler } from '@/components/common/DataQuery';
import { ConstructionProgressEntryResponse } from '@/clients/projects/progress/dto/response/ConstructionProgressEntryResponse';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogTrigger } from '@/components/ui/dialog';
import { CheckCircle2, Clock, Calendar, ImageIcon, Eye } from 'lucide-react';
import { FileByIdViewer } from '@/components/common/File/FileByIdViewer';
import { FileByIdContent } from '@/components/common/File/FileByIdContent';

export const ProjectConstructionProgress: FC<{ projectId: string }> = ({ projectId }) => {  
  const progressQuery = useWrappedRTKQuery(
    useFindConstructionProgressEntriesQuery({ 
      projectId,
      pageSize: 50,
      sortField: 'completionDate',
      sortDirection: 'ASC'
    })
  ).flatMap(it => it.data);

  return (
    <QueryHandler {...progressQuery} emptyDataComponent={<EmptyConstructionProgressState />}>
      {entries => <ProjectConstructionProgressContent entries={entries} />}
    </QueryHandler>
  );
};

const EmptyConstructionProgressState: FC = () => (
  <Card className="shadow-xl bg-gradient-to-br from-background to-muted/20 overflow-hidden">
    <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
      <div className="flex items-center gap-3">
        <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
          <Calendar className="w-6 h-6 text-primary-foreground" />
        </div>
        <div>
          <h3 className="text-3xl font-bold text-foreground">Ход строительства</h3>
          <p className="text-muted-foreground mt-1">План реализации проекта</p>
        </div>
      </div>
    </CardHeader>
    <CardContent className="p-8">
      <div className="text-center py-16">
        {/* Декоративный элемент */}
        <div className="relative mb-8">
          <div className="w-32 h-32 mx-auto bg-gradient-to-br from-muted to-muted/50 rounded-full flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-primary/10 animate-pulse" />
            <Clock className="w-16 h-16 text-muted-foreground relative z-10" />
          </div>
          {/* Декоративные точки */}
          <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-2 bg-accent/40 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
              <div className="w-2 h-2 bg-primary/30 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            </div>
          </div>
        </div>

        {/* Текстовый контент */}
        <div className="max-w-md mx-auto space-y-4">
          <h4 className="text-2xl font-bold text-foreground">
            Ход строительства в разработке
          </h4>
          <p className="text-muted-foreground text-lg leading-relaxed">
            Этапы строительства будут добавлены в ближайшее время. 
            Следите за обновлениями проекта.
          </p>
          
          {/* Информационные карточки */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
            <Card className="bg-accent/20 border-accent/30 p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <Calendar className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Планирование</div>
                  <div className="text-xs text-muted-foreground">Детальная проработка этапов</div>
                </div>
              </div>
            </Card>
            
            <Card className="bg-accent/20 border-accent/30 p-4">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                  <CheckCircle2 className="w-4 h-4 text-primary" />
                </div>
                <div>
                  <div className="font-semibold text-foreground text-sm">Контроль</div>
                  <div className="text-xs text-muted-foreground">Отслеживание прогресса</div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </CardContent>
  </Card>
);

const ProjectConstructionProgressContent: FC<{ entries: ConstructionProgressEntryResponse[] }> = ({ 
  entries 
}) => {
  if (entries.length === 0) {
    return <EmptyConstructionProgressState />;
  }

  return (
    <Card className="shadow-xl bg-gradient-to-br from-background to-muted/20 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-primary/5 to-accent/5 border-b">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <Calendar className="w-6 h-6 text-primary-foreground" />
          </div>
          <div>
            <h3 className="text-3xl font-bold text-foreground">Ход строительства</h3>
            <p className="text-muted-foreground mt-1">
              {entries.filter(e => e.completed).length} из {entries.length} этапов завершено
            </p>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-8">
        <div className="relative">
          {/* Вертикальная линия timeline */}
          <div className="absolute left-5 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary via-accent to-muted-foreground/30" />
          
          <div className="space-y-6">
            {entries.map((entry, index) => (
              <ProgressStep 
                key={entry.id} 
                entry={entry} 
                isLast={index === entries.length - 1}
              />
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

const ProgressStep: FC<{ 
  entry: ConstructionProgressEntryResponse;
  isLast: boolean;
}> = ({ entry, isLast }) => {
  const [imageDialogOpen, setImageDialogOpen] = useState(false);

  const formatDate = (dateString: string): string => {
    return new Intl.DateTimeFormat('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    }).format(new Date(dateString));
  };

  return (
    <div className="relative flex gap-6 group">
      {/* Timeline точка */}
      <div className="relative z-10 flex-shrink-0">
        <div className={`
          w-10 h-10 rounded-full border-3 border-background shadow-lg
          flex items-center justify-center transition-all duration-300
          ${entry.completed 
            ? 'bg-primary group-hover:scale-110' 
            : 'bg-gradient-to-br from-muted to-muted-foreground/20 group-hover:scale-105'
          }
        `}>
          {entry.completed ? (
            <CheckCircle2 className="w-5 h-5 text-primary-foreground" />
          ) : (
            <Clock className="w-4 h-4 text-muted-foreground" />
          )}
        </div>
      </div>

      {/* Контент этапа */}
      <div className="flex-1 pb-6">
        <Card className={`
          transition-all duration-300 hover:shadow-2xl hover:-translate-y-1
          ${entry.completed 
            ? 'bg-gradient-to-r from-accent/30 to-accent/10 border-primary/20' 
            : 'bg-gradient-to-r from-background to-muted/10 hover:bg-accent/5'
          }
        `}>
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h4 className="text-lg font-semibold text-foreground">
                    {entry.title}
                  </h4>
                  <Badge 
                    variant={entry.completed ? "default" : "secondary"}
                    className={`
                      px-3 py-1 text-xs font-medium transition-all
                      ${entry.completed 
                        ? 'bg-primary text-primary-foreground shadow-sm' 
                        : 'bg-muted text-muted-foreground'
                      }
                    `}
                  >
                    {entry.completed ? 'Завершено' : 'В процессе'}
                  </Badge>
                </div>

                <div className="flex items-center gap-2 text-muted-foreground mb-2">
                  <Calendar className="w-4 h-4" />
                  <span className="text-sm">
                    Плановое завершение: {formatDate(entry.completionDate)}
                  </span>
                </div>
              </div>

              {/* Изображение этапа */}
              {entry.imageId && (
                <div className="flex-shrink-0">
                  <Dialog open={imageDialogOpen} onOpenChange={setImageDialogOpen}>
                    <DialogTrigger asChild>
                      <Button
                        variant="outline"
                        size="sm"
                        className="gap-2 hover:shadow-md transition-all duration-300 hover:scale-105"
                        onClick={() => setImageDialogOpen(true)}
                      >
                        <Eye className="w-4 h-4" />
                        Фото этапа
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-4xl w-full">
                      <div className="mt-4">
                        <FileByIdContent 
                          fileId={entry.imageId} 
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};