// API exports (новый объединенный API)
export { projectParticipationApi } from '../projectParticipationApi';

// Hooks exports - Project Steps
export {
  useFindAllProjectStepsQuery,
  useCreateProjectStepMutation,
  useDeleteProjectStepMutation
} from './projectStepsEndpoints';

// Hooks exports - Tranches
export {
  useFindAllTranchesQuery,
  useCreateTrancheMutation,
  usePatchTrancheMutation,
  useDeleteTrancheMutation
} from './tranchesEndpoints';

// Hooks exports - Additional (Fundraising, Land Plot, Tranche Groups, Document Templates)
export {
  usePatchFundraisingStepMutation,
  usePatchLandPlotStepMutation,
  usePatchTrancheGroupStepMutation,
  useFindAllProjectDocumentTemplatesQuery,
  useUpsertProjectDocumentTemplateMutation,
  useDeleteProjectDocumentTemplateMutation,
  useGetPossibleTemplateTypesQuery,
  useGetPossibleParticipantsTypesQuery
} from './additionalEndpoints';

// DTO types exports - data
export type { ProjectStepsFilter } from './dto/data/ProjectStepsFilter';
export type { ProjectsDocumentTemplatesFilter } from './dto/data/ProjectsDocumentTemplatesFilter';
export type { ProjectTypifiedStepPayload } from './dto/data/ProjectTypifiedStepPayload';
export type { FundraisingStepPayload } from './dto/data/FundraisingStepPayload';
export type { LandPlotStepPayload } from './dto/data/LandPlotStepPayload';
export type { LandPlotStepFilter } from './dto/data/LandPlotStepFilter';
export type { TrancheGroupPayload } from './dto/data/TrancheGroupPayload';
export type { TrancheFilter } from './dto/data/TrancheFilter';

// DTO types exports - common
export type { Monetary } from './dto/Monetary';
export type { FileInfoPreview, FileNameData } from './dto/FileInfoPreview';

// DTO types exports - requests
export type { CreateProjectStepRequest } from './dto/request/CreateProjectStepRequest';
export type { PatchFundraisingStepRequest } from './dto/request/PatchFundraisingStepRequest';
export type { PatchLandPlotStepRequest } from './dto/request/PatchLandPlotStepRequest';
export type { PatchTrancheGroupStepRequest } from './dto/request/PatchTrancheGroupStepRequest';
export type { UpsertProjectDocumentTemplateRequest } from './dto/request/UpsertProjectDocumentTemplateRequest';
export type { CreateTrancheRequest } from './dto/request/CreateTrancheRequest';
export type { PatchTrancheRequest } from './dto/request/PatchTrancheRequest';

// DTO types exports - responses
export type { ProjectStepPreview } from './dto/response/ProjectStepPreview';
export type { ProjectStepResponse } from './dto/response/ProjectStepResponse';
export type { FundraisingStepResponse } from './dto/response/FundraisingStepResponse';
export type { LandPlotStepResponse } from './dto/response/LandPlotStepResponse';
export type { TrancheGroupResponse } from './dto/response/TrancheGroupResponse';
export type { ProjectDocumentTemplatePreview } from './dto/response/ProjectDocumentTemplatePreview';
export type { ProjectDocumentTemplateViewPreview } from './dto/response/ProjectDocumentTemplateViewPreview';
export type { TrancheResponse } from './dto/response/TrancheResponse';

// Enums exports (both value and type)
export { ProjectStepType } from './dto/data/ProjectStepType';
export { FundraisingStepStatus } from './dto/data/FundraisingStepStatus';
export { LandPlotStepStatus } from './dto/data/LandPlotStepStatus';
export { TrancheGroupStepStatus } from './dto/data/TrancheGroupStepStatus';
export { DocumentType } from './dto/data/DocumentType';
export { ParticipationType } from './dto/data/ParticipationType';
export { TrancheStatus } from './dto/data/TrancheStatus';