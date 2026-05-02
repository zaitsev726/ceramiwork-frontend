import React, { FC, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { ToggleGroup, ToggleGroupItem } from '@/components/ui/toggle-group';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Card } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { CreateProjectForm } from '@/components/Projects2/create/CreateProjectForm';

export const CreateProjectModal: FC<{parentProjectId?: string}> = ({parentProjectId}) => {
  const [open, setOpen] = useState(false)

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button onClick={() => setOpen(true)}>Добавить проект</Button>
      </DialogTrigger>
      <DialogContent className="!max-w-fit">
        <DialogHeader>
          <DialogTitle>Добавление нового проекта</DialogTitle>
          <DialogDescription>
            Заполните поля Вашего нового проекта
          </DialogDescription>
        </DialogHeader>

        <CreateProjectForm
          parentProjectId={parentProjectId}
          afterSubmit={() => setOpen(false)}
        />

      </DialogContent>
    </Dialog>
  )
}