import { PageRequest } from '@/clients/common/types';

export interface ProjectsFilter extends PageRequest {
  published?: boolean;
  parentId?: string;
  parentsOnly?: boolean;
  childrenOnly?: boolean;
  authUserId?: string;
}