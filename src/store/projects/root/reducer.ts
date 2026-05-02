import { createSlice } from '@reduxjs/toolkit';
import {
  fetchProjects,
  fetchProjectsWithOptions,
  fetchProjectTree,
  fetchProjectImages,
  fetchProjectById,
  fetchVillageHouse,
  fetchProjectSteps,
  fetchProjectShares,
  createProject,
  patchProject,
  fetchProjectShare,
  buyProjectShare
} from './actions';

import {IProjectData, IProjectsState, IProjectBuilding, IProjectConfiguration, IProjectItem} from './types';

const initialProjectData: IProjectData = {
  id: '',
  model: '',
  projectType: '',
  description: '',
  projectSpecs: {
    floorsCount: 1,
  },
  fileInfo: {
    fileId: '',
    fileUrl: '',
  },
}

const initialProjectConfiguration: IProjectConfiguration = {
  options: [],
  specs: {
    roomsCount: 0,
    livingArea: 0,
    totalArea: 0,
  },
  price: 0,
  images: [],
}

const initialVillageHouse: IProjectBuilding = {
  name: '',
  price: 0,
  projectData: initialProjectData,
  projectConfiguration: initialProjectConfiguration,
  bought: false,
  finished: false,
}

const initialProjects: IProjectsState = {
  projects: {
    data: [],
    size: 0
  },
  project: {
    data: undefined,
    projectSteps: [],
    projectShares: [],
  },
  share: undefined,
  projectCreation: {
    draft: undefined
  },
  projectData: {},
  villageHouse: initialVillageHouse,
};

const projectsSlice = createSlice({
  name: 'projects',
  initialState: initialProjects,
  reducers: {
    clearProjectCreation(state) {
      state.projectCreation.draft = undefined;
    },
    passDraftToProjectData(state) {
      state.project.data = state.projectCreation.draft;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProjects.fulfilled, (state, { payload }) => {
        state.projects.data = payload?.data;
        state.projects.size = state.projects.data.length;
      })
      .addCase(fetchProjectSteps.fulfilled, (state, { payload }) => {
        console.log("steps reducer ", payload)
        state.project.projectSteps = payload?.data;
      })
      .addCase(fetchProjectShares.fulfilled, (state, { payload }) => {
        state.project.projectShares = payload?.data;
      })
      .addCase(fetchProjectShare.fulfilled, (state, { payload }) => {
        state.share = payload;
      })
      .addCase(buyProjectShare.fulfilled, (state, { payload }) => {
        state.project.projectShares = state.project.projectShares.map(share => 
          share.id === payload.id ? payload : share
        );
      })
      .addCase(fetchProjectById.fulfilled, (state, { payload }) => {
        state.project.data = payload;
      })
      .addCase(createProject.fulfilled, (state, { payload }) => {
          state.projectCreation.draft = payload;
        })
      .addCase(patchProject.fulfilled, (state, { payload }) => {
        state.projectCreation.draft = payload;
        state.project.data = payload;
      })
      .addCase(fetchVillageHouse.fulfilled, (state, { payload }) => {
        state.villageHouse = payload;
      });
  }
});

export const {
  clearProjectCreation,
    passDraftToProjectData
} = projectsSlice.actions;

export default projectsSlice.reducer;
