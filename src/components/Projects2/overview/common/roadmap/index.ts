/**
 * Roadmap feature exports
 * Main entry point for the roadmap functionality
 */

// Main container - use this component to display the roadmap
export { RoadmapContainer } from './RoadmapContainer';
export type { RoadmapMode } from './RoadmapContainer';

// Container components (NEW - main entry points)
export { AdminRoadmap } from './containers/AdminRoadmap';
export { AdminRoadmap as AdminRoadmapEditor } from './containers/AdminRoadmap'; // Обратная совместимость
export { ParticipantRoadmap } from './containers/ParticipantRoadmap';
export { ViewerRoadmap } from './containers/ViewerRoadmap';
export { ViewerRoadmap as RoadmapViewer } from './containers/ViewerRoadmap'; // Обратная совместимость
export { QuickAction, QuickActionCompact } from './containers/QuickAction';
// Shared components
export { StepCard } from './shared/StepCard';
export { TrancheCard } from './shared/TrancheCard';
export { DocumentViewer } from './shared/DocumentViewer';
export { DocumentSigner } from './shared/DocumentSigner';
export { ActSigner } from './shared/ActSigner';
export { BaseDocumentSigner } from './shared/BaseDocumentSigner';
export { MoneyTransfer } from './shared/MoneyTransfer';
export { SignatureConfirmDialog } from './shared/SignatureConfirmDialog';
export { ExpandableCard } from './shared/ExpandableCard';
export { BaseTemplateUploader } from './shared/BaseTemplateUploader';
export { ActViewer } from './shared/ActViewer';

// Step-specific components
export { StepCreator } from './steps/tranche-group/components/StepCreator';
export { ActTemplateUploader } from './steps/tranche-group/components/ActTemplateUploader';
export { TrancheManager } from './steps/tranche-group/components/TrancheManager';

// Hooks and utilities
export { 
  WithProjectRoadmapType, 
  useProjectRoadmapType, 
  getRoadmapType 
} from './hooks/useProjectRoadmapType';
export type { RoadmapProjectType } from './hooks/useProjectRoadmapType';

// ============================================================================
// NEW MODULAR ARCHITECTURE
// ============================================================================

// Core types, constants, and registry
export * from './core/types';
export * from './core/constants';
export { 
  registerStepModule, 
  getStepModule, 
  getStepAction, 
  getAllActions, 
  getTopAction 
} from './core/StepRegistry';
export type { StepModule } from './core/StepRegistry';

// Core hooks
export { useStepAction, useAllStepActions } from './core/hooks/useStepAction';
export type { UseStepActionParams, UseStepActionResult } from './core/hooks/useStepAction';

// Step modules - import для регистрации, но не для re-export (избегаем конфликтов)
import './steps';

// Экспорт конкретных элементов из модулей (без конфликтов)
export { getLandPlotAction, LandPlotStepModule } from './steps/land-plot';
export { getTrancheGroupAction, TrancheGroupStepModule } from './steps/tranche-group';
export { getFundraisingAction, FundraisingStepModule } from './steps/fundraising';

// Containers and utilities
export * from './containers';
