# 🗺️ Roadmap Feature - Implementation Status

## ✅ Implemented Components

### Phase 1: Foundation & Shared Components (100% Complete) ✅
- ✅ **Types & Constants**
  - `types/RoadmapTypes.ts` - TypeScript interfaces for components
  - `constants/RoadmapConstants.ts` - Project types, statuses, constants

- ✅ **Shared Components** (`shared/`)
  - `StepCard.tsx` - Display step information with view/edit modes, delete functionality
  - `TrancheCard.tsx` - Display tranche information with status badges, edit/delete actions
  - `DocumentViewer.tsx` - View documents and templates, compact paired display, file preview

- ✅ **Hooks** (`hooks/`)
  - `useProjectRoadmapType.tsx` - Automatic project type detection and conversion
  - `WithProjectRoadmapType` - HOC component for type-safe rendering

### Phase 2: Public Viewer (100% Complete) ✅
- ✅ **RoadmapViewer** (`viewer/RoadmapViewer.tsx`)
  - Public read-only view for all users
  - Supports both FUNDRAISING and TRANCHE_GROUP projects
  - Displays steps, tranches, and document templates
  - Uses Container/Presentation pattern with QueryHandler
  - Automatic project type detection via WithProjectRoadmapType

### Phase 3: Admin Components (100% Complete) ✅
- ✅ **StepCreator** (`admin/components/StepCreator.tsx`)
  - Create/edit fundraising steps with amount validation (100k increments)
  - Create/edit tranche groups with custom titles
  - FUNDRAISING: only 1 step allowed with fixed title "Сбор средств"
  - TRANCHE_GROUP: unlimited steps
  - Form validation with React Hook Form
  - Edit mode support with stepToEdit prop
  - Patch mutations: usePatchFundraisingStepMutation, usePatchTrancheGroupStepMutation

- ✅ **TemplateUploader** (`admin/components/TemplateUploader.tsx`)
  - File upload to backend (useUploadFileMutation)
  - Template creation with stepId, projectId, stepType
  - Support for INDIVIDUAL and LEGAL participation types
  - Categorized display: current step templates vs recommended templates
  - File preview with FilePreviewButton
  - Delete template functionality
  - Visual feedback for recommended templates

- ✅ **TrancheManager** (`admin/components/TrancheManager.tsx`)
  - Create tranches within a group
  - Edit existing tranches (title, amount)
  - Delete tranches
  - Form validation with monetary input
  - Displays tranches with TrancheCard in view mode

- ✅ **AdminRoadmapEditor** (`admin/AdminRoadmapEditor.tsx`)
  - Main admin interface for roadmap setup
  - Automatic project type detection via WithProjectRoadmapType
  - FundraisingEditor: step creation/edit/delete + template upload
  - TrancheGroupEditor: group creation/edit/delete + tranche management + template upload
  - Edit state management for steps
  - QueryHandler integration for data loading

### Phase 4: Participant Components (0% Complete) ❌
- ❌ **DocumentSigner** - Not implemented
- ❌ **MoneyTransfer** - Not implemented  
- ❌ **ActStub** - Not implemented
- ❌ **ParticipantRoadmap** - Not implemented

### Phase 5: Integration (75% Complete) ⚠️
- ✅ **RoadmapContainer** (`RoadmapContainer.tsx`)
  - Mode-based routing: ADMIN_EDIT, PUBLIC_VIEW, PARTICIPANT_VIEW
  - ADMIN_EDIT → AdminRoadmapEditor (fully working)
  - PUBLIC_VIEW → RoadmapViewer (fully working)
  - PARTICIPANT_VIEW → RoadmapViewer (temporary, needs ParticipantRoadmap)
  
- ⚠️ **TODO**: Automatic mode determination
  - Manual mode prop currently used
  - Need to implement auth state checking
  - Need to implement share ownership checking
  - Need to implement project status checking

---

## 📝 Usage

### Basic Usage

```tsx
import { RoadmapContainer } from '@/components/Projects2/overview/common/roadmap';

// Режим автоматически определяется на основе projectId и текущего пользователя
// В данный момент используется ручной режим
function ProjectPage() {
  return (
    <RoadmapContainer 
      projectId="project-123"
      mode="PUBLIC_VIEW" // или ADMIN_EDIT, PARTICIPANT_VIEW
    />
  );
}
```

### Admin Edit Mode

```tsx
// Администратор заполняет дорожную карту до публикации проекта
<RoadmapContainer projectId={projectId} mode="ADMIN_EDIT" />

// Или напрямую использовать AdminRoadmapEditor
import { AdminRoadmapEditor } from '@/components/Projects2/overview/common/roadmap';
<AdminRoadmapEditor projectId={projectId} />
```

### Public View Mode

```tsx
// Любой пользователь просматривает дорожную карту
<RoadmapContainer projectId={projectId} mode="PUBLIC_VIEW" />

// Или напрямую использовать RoadmapViewer
import { RoadmapViewer } from '@/components/Projects2/overview/common/roadmap';
<RoadmapViewer projectId={projectId} />
```

### Using Individual Components

```tsx
import { StepCard, TrancheCard, DocumentViewer } from '@/components/Projects2/overview/common/roadmap';

// Display a step card with edit/delete actions
<StepCard 
  step={stepData} 
  mode="edit" 
  onEdit={(id) => handleEdit(id)}
  onDelete={(id) => handleDelete(id)}
/>

// Display a tranche card
<TrancheCard 
  tranche={trancheData} 
  mode="edit"
  orderNumber={1}
  onEdit={(id) => handleEdit(id)}
  onDelete={(id) => handleDelete(id)}
/>

// View documents with compact template display
<DocumentViewer 
  documents={documentsData}
  templates={templatesData} 
  showTemplates={true} 
/>
```

---

## 🔧 API Integration

All components use RTK Query hooks from:
- `@/clients/projects/steps` - Steps, tranches, templates
- `@/clients/projects/shares` - Investment shares
- `@/clients/documentmanagement` - Documents, EDO
- `@/clients/filemanagement` - File upload

### Key APIs Used:
- `useFindAllProjectStepsQuery` - Fetch project steps
- `useCreateProjectStepMutation` - Create new step
- `usePatchFundraisingStepMutation` - Update FUNDRAISING step
- `usePatchTrancheGroupStepMutation` - Update TRANCHE_GROUP step
- `useDeleteProjectStepMutation` - Delete step
- `useFindAllTranchesQuery` - Fetch tranches for group
- `useCreateTrancheMutation` - Create tranche
- `usePatchTrancheMutation` - Update tranche
- `useDeleteTrancheMutation` - Delete tranche
- `useFindAllProjectDocumentTemplatesQuery` - Fetch document templates
- `useUpsertProjectDocumentTemplateMutation` - Upload template
- `useDeleteProjectDocumentTemplateMutation` - Delete template
- `useUploadFileMutation` - Upload file to backend
- `useFindProjectByIdQuery` - Get project info for type detection

---

## 🚧 TODO - Remaining Work

### High Priority (Land Plot Integration)

#### LAND-01. **Extend StepCreator for LAND_PLOT**

- **Location**: `constants/RoadmapConstants.ts`, `types/RoadmapTypes.ts`, `admin/components/StepCreator.tsx`
- **Features**:
    - Add `LAND_PLOT` to step/project type enums and introduce `LandPlotStepStatus` mapping.
    - Render radio toggle for `TRANCHE_GROUP` vs `LAND_PLOT` with required `title` + monetary `amount`.
    - Ensure create/edit mutations send `LAND_PLOT` payloads with default status `NEW`.
- **References**: `docs/requirements/project-roadmap-enhancement.md` (FR-001) and
  `src/components/Projects2/overview/common/roadmap/docs/landplot_ui_ux.md` (§5.1, §10, §11).

#### LAND-02. **Update Admin StepCard for LAND_PLOT**

- **Location**: `shared/StepCard.tsx`, `admin/AdminRoadmapEditor.tsx`
- **Features**:
    - Render LAND_PLOT icon, status badge, amount and instructions block per UX spec.
    - Show document block via `DocumentViewer` with manual signing guidance.
    - Surface participant share table with action expectations.
- **References**: `landplot_ui_ux.md` (§5.2, §10) and requirements FR-004, FR-012.

#### LAND-03. **Implement Participant LAND_PLOT Flow**

- **Location**: `participant/ParticipantRoadmap.tsx`, `participant/components/DocumentSigner.tsx`
- **Features**:
    - Render standalone LAND_PLOT card with status badge, progress indicator and action gating.
    - Gate admin/buyer buttons by `InvestmentShareStatus` and show pending actor label.
    - Integrate manual document download with contextual hint.
- **References**: `landplot_ui_ux.md` (§6), requirements FR-006, FR-012, FR-016.

#### LAND-04. **Add Manual Signing Confirmation Dialogs**

- **Location**: `participant/ParticipantRoadmap.tsx`, `components/ui/dialog`
- **Features**:
    - Use Dialog-based modals before confirming admin/buyer signatures.
    - Show loading state during PATCH and success toast on completion.
- **References**: `landplot_ui_ux.md` (§6.3) and requirement FR-007.

### Medium Priority (Land Plot Follow-up)

#### LAND-05. **Participation-Type Specific Instructions**

- **Location**: `participant/ParticipantRoadmap.tsx`
- **Features**:
    - Display Sign vs Diadoc hint based on `participant.participationType`.
    - Localize copy with UX-approved messaging.
- **References**: `landplot_ui_ux.md` (§6.2), requirement FR-016.

#### LAND-06. **Responsive & QA Coverage for LAND_PLOT**

- **Location**: LAND_PLOT views across admin/participant/public
- **Features**:
    - Validate responsive behavior per breakpoint matrix (§8).
    - Add targeted tests for Happy Path + error scenario (§9, §11).
- **References**: `landplot_ui_ux.md` (§8, §9, §11).

#### LAND-07. **Align Backend Document Flow**

- **Owners**: Frontend + Backend
- **Task**:
    - Confirm whether LAND_PLOT documents auto-generate or require manual trigger.
    - Update UI CTA (generate/download) once backend behavior finalized.
- **References**: `landplot_ui_ux.md` (§5.3, §12.2).

#### LAND-08. **Finalize Modal Copy with Design**

- **Owners**: Frontend + UX
- **Task**:
    - Approve modal titles, warnings and toasts for manual signing.
    - Track outcome in `IMPLEMENTATION_STATUS.md` once confirmed.
- **References**: `landplot_ui_ux.md` (§6.3, §12.1).

### High Priority (Participant Mode - Phase 4)

#### 1. **Implement ParticipantRoadmap Component** 
Main component for participant view mode (both admin and buyer after purchase)
- **Location**: `participant/ParticipantRoadmap.tsx`
- **Features**:
  - Display roadmap with interactive actions
  - Different views for FUNDRAISING vs TRANCHE_GROUP
  - Hide templates where documents are generated
  - Show actual documents (not templates)
  - Context-aware action buttons based on status

#### 2. **Implement DocumentSigner Component**
EDO document signing workflow
- **Location**: `participant/components/DocumentSigner.tsx`
- **Features**:
  - Check for existing document and EDO link
  - Upload document to EDO (admin only)
  - Navigate to EDO for signing
  - Display signing status
- **APIs**:
  - `useGetDocumentQuery(fileId)` - Check document status
  - `useUploadFileIntoEDMSMutation()` - Upload to EDO
- **States**: NEW → UPLOADED_TO_EDO → SIGNED_BY_ADMIN → SIGNED_BY_BUYER

#### 3. **Implement MoneyTransfer Component**
Money transfer management for both participants
- **Location**: `participant/components/MoneyTransfer.tsx`
- **Features**:
  - Buyer: Mark money as sent
  - Admin: Confirm money received
  - Display transfer status with badges
- **APIs**:
  - `useFindAllMoneyTransfersQuery({ stepId: shareId })` - Get transfers
  - `usePatchMoneyTransferMutation()` - Update status
- **States**: NEW → MONEY_WAS_SENT → MONEY_WAS_RECEIVED

#### 4. **Implement ActStub Component** ⚠️
Temporary stub for act signing (until API is clarified)
- **Location**: `participant/components/ActStub.tsx`
- **Features**:
  - Informational message about feature in development
  - Placeholder for future act signing workflow
- **Note**: Will be replaced with real implementation after DocumentType.ACT_DOCUMENT is added

### Medium Priority (Integration - Phase 5)

#### 5. **Automatic Mode Determination in RoadmapContainer**
Implement smart mode detection based on user context
- **TODO**:
  - Investigate auth state structure in Redux
  - Check user role (isAdmin)
  - Check project participation (useFindAllInvestmentSharesQuery)
  - Check project publication status
  - Implement `determineMode()` function
- **Logic**:
  ```typescript
  if (isAdmin && !isPublished) return 'ADMIN_EDIT';
  if ((isAdmin || isParticipant) && isPublished) return 'PARTICIPANT_VIEW';
  return 'PUBLIC_VIEW';
  ```

#### 6. **Enhanced Error Handling**
- Add user-friendly error messages
- Implement retry logic for failed operations
- Add loading states for long-running operations

### Low Priority (Polish & Testing)

#### 7. **Add Animations**
- Smooth transitions between states
- Loading animations
- Success/error feedback animations

#### 8. **Responsive Design Improvements**
- Mobile-optimized layouts
- Touch-friendly action buttons
- Adaptive grid for templates

#### 9. **Accessibility (a11y)**
- Keyboard navigation
- Screen reader support
- ARIA labels for all interactive elements

#### 10. **Comprehensive Testing**
- Unit tests for all components
- Integration tests for workflows
- E2E tests for complete user journeys

---

## 📚 Documentation References

- **API Mapping**: `ROADMAP_API_MAPPING.md` - Complete API-to-action mapping
- **Implementation Plan**: `ROADMAP_IMPLEMENTATION_PLAN.md` - Detailed phase-by-phase plan
- **Quick Reference**: `QUICK_REFERENCE.md` - Quick lookup guide
- **Architecture Prompt**: `.github/prompts/webcode.prompt.md` - Component design principles
- **Hooks Documentation**: `hooks/README.md` - useProjectRoadmapType usage guide

---

## 🎨 Design Principles

All components follow:
- ✅ Container/Presentation pattern
- ✅ QueryHandler for data loading states
- ✅ System theme colors only (no custom colors)
- ✅ Premium design aesthetic with gradients and shadows
- ✅ TypeScript strict typing
- ✅ React Hook Form for forms with validation
- ✅ shadcn/ui components
- ✅ Reusable FilePreviewButton for file viewing

---

## 🐛 Known Issues & Limitations

### Resolved ✅
- ~~TemplateUploader: Missing stepType parameter~~ ✅ Fixed
- ~~File Upload: No file upload API integration~~ ✅ Fixed
- ~~StepCreator: Missing edit functionality~~ ✅ Fixed
- ~~DocumentViewer: Large template display~~ ✅ Fixed with compact paired view
- ~~FUNDRAISING: Multiple steps allowed~~ ✅ Fixed - only 1 step
- ~~MoneyTransfer: Monetary type structure confusion~~ ✅ Fixed - simple number

### Active ⚠️
1. **Auth State Structure Unknown**: Mode determination commented out in RoadmapContainer
2. **Act Document Type**: Temporary stub until API clarifies ACT_DOCUMENT type
3. **ParticipantRoadmap**: Not implemented - currently shows RoadmapViewer for PARTICIPANT_VIEW mode

### Future Considerations 💭
- Notification system for status changes
- Real-time updates via WebSocket
- Document version history
- Bulk operations for admin

---

## 📈 Progress Tracker

- **Overall**: ~75% complete (up from 40%)
- **Foundation (Phase 1)**: 100% ✅
- **Public View (Phase 2)**: 100% ✅  
- **Admin Mode (Phase 3)**: 100% ✅ (was 40%)
- **Participant Mode (Phase 4)**: 0% ❌
- **Integration (Phase 5)**: 75% ⚠️ (was 50%)

### Recent Progress (Session Update)
- ✅ Completed StepCreator edit functionality
- ✅ Completed TemplateUploader file upload and categorization
- ✅ Completed TrancheManager implementation
- ✅ Completed AdminRoadmapEditor with full CRUD
- ✅ Refactored DocumentViewer with compact paired templates
- ✅ Fixed FUNDRAISING single-step restriction
- ✅ Added FilePreviewButton integration
- ✅ Implemented edit state management across admin components

---

## 💡 Next Steps

### Immediate (Week 1-2)
1. **Implement ParticipantRoadmap skeleton**
   - Create basic structure for FUNDRAISING display
   - Create basic structure for TRANCHE_GROUP display
   - Integrate with RoadmapContainer

2. **Implement DocumentSigner**
   - EDO upload button (admin)
   - EDO navigation link
   - Status display

3. **Implement MoneyTransfer**
   - Buyer action: mark sent
   - Admin action: confirm received
   - Status badges

### Short-term (Week 3-4)
4. **Implement ActStub** (temporary)
5. **Investigate and implement automatic mode determination**
6. **End-to-end testing of admin flow**

### Long-term (Month 2+)
7. **Replace ActStub with real implementation** (after API clarification)
8. **Complete E2E testing for all user journeys**
9. **Performance optimization and polish**

---

**Last Updated**: 6 октября 2025  
**Version**: 2.0.0-beta  
**Status**: Admin Mode Complete, Participant Mode Pending 🚧
