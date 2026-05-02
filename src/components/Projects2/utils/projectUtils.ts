import { ProjectType } from '@/clients/projects/root/dto/data/ProjectType';

export function isChild(type: ProjectType): boolean {
  return type != ProjectType.GROUP;
}