import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { API_BASE_URL } from "../../../config";
import { TOKEN_STORAGE_KEY } from "../../../common/constants";
import {IProjectStepResponse, IProjectStepsFilter, IUpsertProjectStepRequest} from "./types";
import {PageResponse} from "../../common/types";


export const stepsApi = createApi({
    reducerPath: 'stepsRtkApi',
    tagTypes: ['ProjectSteps'],
    baseQuery: fetchBaseQuery({
        baseUrl: API_BASE_URL,
        prepareHeaders: (headers) => {
            const token = localStorage.getItem(TOKEN_STORAGE_KEY);
            if (token) {
                headers.set('Authorization', `Bearer ${token}`);
            }
            return headers;
        }
    }),
    endpoints: (builder) => ({
        getProjectSteps: builder.query<PageResponse<IProjectStepResponse>, IProjectStepsFilter>({
            query: (params) => ({
                url: '/v1/projects/steps',
                params: {
                    projectId: params.projectId,
                    pageSize: params.pageSize,
                    pageNum: params.pageNum
                }
            }),
            providesTags: (result, error, arg) =>
                result
                    ? [
                        ...result.data.map(({ id }) => ({ type: 'ProjectStep' as const, id })),
                        { type: 'ProjectSteps' as const, id: arg.projectId },
                        { type: 'ProjectSteps' as const, id: 'LIST' }
                    ]
                    : [{ type: 'ProjectSteps' as const, id: 'LIST' }]
        }),
        createProjectStep: builder.mutation<IProjectStepResponse, { projectId: string, request: IUpsertProjectStepRequest }>({
            query: ({ projectId, request }) => ({
                url: `/v1/projects/${projectId}/steps`,
                method: 'POST',
                body: request
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'ProjectSteps', id: arg.projectId },
                { type: 'ProjectSteps', id: 'LIST' }
            ]
        }),
        updateProjectStep: builder.mutation<IProjectStepResponse, { stepId: string, request: IUpsertProjectStepRequest }>({
            query: ({ stepId, request }) => ({
                url: `/v1/projects/steps/${stepId}`,
                method: 'PUT',
                body: request
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'ProjectSteps', id: 'LIST' }
            ]
        }),
        deleteProjectStep: builder.mutation<void, string>({
            query: (stepId) => ({
                url: `/v1/projects/steps/${stepId}`,
                method: 'DELETE'
            }),
            invalidatesTags: (result, error, arg) => [
                { type: 'ProjectSteps', id: 'LIST' }
            ]
        }),
    }),
});

export const {
    useGetProjectStepsQuery,
    useCreateProjectStepMutation,
    useUpdateProjectStepMutation,
    useDeleteProjectStepMutation
} = stepsApi;