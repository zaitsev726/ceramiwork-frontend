import { createAsyncThunk } from '@reduxjs/toolkit';

import { projectsApi } from 'services/api/projectsApi';
import {
    PROJECTS_WITH_OPTIONS,
    PROJECTS_FETCH_MARKET_LIST,
    PROJECTS_GET_TREE,
    PROJECTS_IMAGES,
    PROJECT_BY_ID,
    PROJECTS_FETCH_VILLAGE_HOUSE,
    IProjectBuilding,
    PROJECTS_FETCH_STEPS,
    PROJECTS_FETCH_SHARES,
    CREATE_PROJECT,
    CreateProject,
    IProjectItem,
    PATCH_PROJECT,
    PROJECTS_CREATE_SHARE,
    IProjectSharePreview,
    PROJECTS_CREATE_STEP,
    IProjectStep,
    IProjectShareFilter,
    PROJECTS_FETCH_SHARE,
    IProjectSharePatch,
    PROJECTS_BUY_SHARE,
    PROJECTS_PATCH_SHARE,
    PROJECTS_DELETE_SHARE,
    PROJECTS_UPDATE_STEP, PROJECTS_DELETE_STEP
} from './types';

export const fetchProjects = createAsyncThunk(PROJECTS_FETCH_MARKET_LIST, async params => {
  const response = await projectsApi.getList(params);
  return response;
});

export const fetchProjectSteps = createAsyncThunk(PROJECTS_FETCH_STEPS, async (projectId: string) => {
  const response = await projectsApi.getSteps({ projectId: projectId });
  return response;
});

export const createProjectStep = createAsyncThunk(
    PROJECTS_CREATE_STEP,
    async ({ projectId, data }: { projectId: string; data: IProjectStep }) => {
        const response = await projectsApi.createStep(projectId, data);
        return response;
    }
);

export const updateProjectStep = createAsyncThunk(
    PROJECTS_UPDATE_STEP,
    async ({ stepId, data }: { stepId: string; data: IProjectStep }) => {
        const response = await projectsApi.updateStep(stepId, data);
        return response;
    }
);

export const deleteProjectStep = createAsyncThunk(
    PROJECTS_DELETE_STEP,
    async ({ stepId }: { stepId: string; }) => {
        const response = await projectsApi.deleteStep(stepId);
        return response;
    }
);

export const fetchProjectShares = createAsyncThunk(PROJECTS_FETCH_SHARES, async (filter: IProjectShareFilter) => {
  const response = await projectsApi.getShares(filter);
  return response;
});
export const fetchProjectShare = createAsyncThunk(
    PROJECTS_FETCH_SHARE,
    async ({ projectId, shareId } :{ projectId: string, shareId: string}) => {
        const response = await projectsApi.getShare(projectId, shareId);
        return response;
    });

export const createProjectShare = createAsyncThunk(
    PROJECTS_CREATE_SHARE,
    async ({ projectId, data }: { projectId: string; data: IProjectSharePatch }) => {
        const response = await projectsApi.createShare(projectId, data);
        return response;
    }
);

export const patchProjectShare = createAsyncThunk(
    PROJECTS_PATCH_SHARE,
    async ({ projectId, shareId, data }: { projectId: string; shareId: string; data: IProjectSharePatch }) => {
        const response = await projectsApi.patchShare(projectId, shareId, data);
        return response;
    }
);

export const deleteProjectShare = createAsyncThunk(
    PROJECTS_DELETE_SHARE,
    async ({ projectId, shareId }: { projectId: string; shareId: string }) => {
        const response = await projectsApi.deleteShare(projectId, shareId);
        return response;
    }
);

export const buyProjectShare = createAsyncThunk(
    PROJECTS_BUY_SHARE,
    async ({ projectId, shareId, participation }: { projectId: string; shareId: string, participation: string }) => {
        const response = await projectsApi.buyShare(projectId, shareId, participation);
        return response;
    }
);

export const fetchProjectTree = createAsyncThunk(PROJECTS_GET_TREE, async params => {
  const response = await projectsApi.getProjectTree(params);
  return response;
});

export const fetchProjectById = createAsyncThunk(PROJECT_BY_ID, async (id: string) => {
  const response = await projectsApi.getById(id);
  return response;
});

export const createProject = createAsyncThunk(CREATE_PROJECT, async (data: CreateProject) => {
    const response = await projectsApi.createProject(data);
    return response;
})

export const fetchProjectsWithOptions = createAsyncThunk(
  PROJECTS_WITH_OPTIONS,
  async (id: string) => {
    const response = await projectsApi.getByIdWithOptions(id);
    return response;
  }
);

export const fetchProjectImages = createAsyncThunk(PROJECTS_IMAGES, async (image: any) => {
  const response = await projectsApi.getImages(image.fileId);
  return { payload: response, type: image.type };
});

export const fetchVillageHouse = createAsyncThunk(
  PROJECTS_FETCH_VILLAGE_HOUSE,
  async (name: number) => {
    const response: IProjectBuilding = await projectsApi.getVillageHouse(name);
    return response;
  }
);

export const patchProject = createAsyncThunk(
  PATCH_PROJECT,
  async ({ projectId, data }: { projectId: string; data: Partial<IProjectItem> }) => {
      console.log("patch project with", data)
    const response = await projectsApi.patchProject(projectId, data);
    return response;
  }
);
