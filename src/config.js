export const API_BASE_URL = 'http://localhost:8080/api';
export const API_ROUTES = {
  auth: {
    registration: '/v1/user',
    login: '/v1/user/login',
    passwordRestore: '/v1/user/passwordRestoration',
    password: '/v1/user/password',
    sendEmailConfirmation: '/v1/user/{authUserId}/emailConfirmation',
    emailConfirmation: '/v1/user/emailConfirmation',
    refreshToken: '/v1/user/refresh'
  },
  user: {
    updatePassword: '/v1/user/{authUserId}/password',
    all: '/v1/users/all',
    getCommon: '/v1/users',
    updateCommon: '/v1/users',
    getBankDetailsById: 'v1/bank-details/users/{authUserId}', //для админа
    getBankDetails: 'v1/bank-details/current', //для пользователя
    updateBankDetails: 'v1/bank-details',
    createBankDetails: 'v1/bank-details',
    byId: '/v1/users/{userId}'
  },
  organization: {
    get: '/v1/organizations/current',
    getById: '/v1/organizations/users/{authUserId}',
    create: '/v1/organizations',
    update: '/v1/organizations'
  },
  individualUser: {
    get: '/v1/individual-users/current',
    getById: '/v1/individual-users/users/{authUserId}',
    create: '/v1/individual-users',
    update: '/v1/individual-users'
  },
  partners: {
    fetchPartners: '/v1/partners',
    fetchList: '/v1/partners/issues',
    updateStatus: '/v1/partners/issues/{issuePartnerId}',
    createIssue: '/v1/partners/issues',
    updateIssue: '/v1/partners/issues',
    getOrders: '/v1/partners/issues/executors/orders',
    getExecutors: '/v1/partners/issues/executors',
    getPartnerIssue: '/v1/partners/issues/executors/orders/{orderExecutionIssueId}',
    getPartnerInfo: '/v1/partners/{partnerId}',
    fetchRepresentatives: '/v1/partners/representatives',
    getPartnerCurrent: 'v1/partners/current',
    fetchOrderDocuments: '/v2/partners/issues/{id}/documents',
    addDocumentTemplatePartnerOrder: '/v2/partners/issues/{orderExecutionIssueId}/templates',
    addDocumentPartnerOrder: '/v2/partners/issues/{orderExecutionIssueId}/documents',
    deleteDocumentFromOrder: '/v2/partners/issues/{orderExecutionIssueId}/documents/{fileId}',
    getPartnerByAuthId: 'v1/partners/users/{authUserId}'
  },
  projects: {
    getList: '/v1/projects',
    getById: '/v1/projects/{projectId}',
    getByIdWithOptions: 'projects/{projectId}/with-options',
    getTree: '/v1/projects/options',
    getImages: '/v1/projects/images/{imageId}',
    getSteps: '/v1/projects/steps',
    createStep: '/v1/projects/{projectId}/steps',
    updateStep: '/v1/projects/steps/{stepId}',
    deleteStep: '/v1/projects/steps/{stepId}',
    getShares: '/v1/projects/shares',
    getShare: '/v1/projects/shares/{shareId}',
    createShare: '/v1/projects/{projectId}/shares',
    patchShare: '/v1/projects/shares/{shareId}',
    deleteShare: '/v1/projects/shares/{shareId}',
    buyShare: '/v1/projects/shares/{shareId}/actions/participate',
    create: '/v1/projects',
    patch: '/v1/projects/{projectId}',
    getVillageHouse: '/v1/store/township/building/{name}'
  },
  portfolio: {
    getSharesList: '/v1/projects/shares',
  },
  orders: {
    list: '/v1/orders',
    item: '/v1/orders/{orderId}',
    edit: '/v1/orders/{orderId}',
    archive: '/v1/orders/archive',
    archivePartners: '/v1/partners/issues/executors/orders/archive',
    usersOrder: '/v1/orders/users/{authUserId}',
    editLandData: '/v1/orders/{orderId}/land',
    addDocuments: '/v2/orders/{orderId}/documents',
    editDocuments: '/v1/orders/{orderId}/documents',
    removeDocuments: '/v2/orders/{orderId}/documents/{fileId}',
    create: '/v1/orders',
    assignExecutors: '/v1/orders/{orderId}/assign',
    getAggregatedInfo: '/v1/orders/users/{authUserId}/aggregated'
  },
  commercial: {
    fetchNomenclatureCategoriesByCode: '/v2/nomenclature/namespaces/{code}/categories',
    getCategory: '/v1/commercial/category',
    createCategory: '/v2/nomenclature/namespaces/{code}/categories',
    deleteCategory: '/v2/nomenclature/namespaces/{code}/categories/{id}',
    getOffers: '/v1/commercial/category/report',
    getTemplate: '/v1/commercial/template/{categoryId}',
    createOffer: '/v1/commercial/offer',
    getOffer: '/v1/commercial/offer',
    updateOffer: '/v1/commercial/offer',
    getUserOffer: '/v1/commercial/offer/{partnerId}/{categoryId}',
    fetchNomenclature: '/v2/nomenclature/namespaces/{code}/data',
    updateNomenclature: '/v2/nomenclature/namespaces/{code}/data',
    addNomenclature: '/v1/commercial/nomenclature',
    fetchNomenclatureNamespace: '/v1/nomenclature/namespaces',
    fetchNomenclatureNamespaceByCode: '/v2/nomenclature/namespaces/{code}/columns-definitions',
    getCommercialCategories: '/v2/commercial-categories/search',
    updateCommercialOffers: '/v2/commercial-offers',
    createCommercialOffers: '/v2/commercial-offers',
    getCommercialsOffers: '/v2/commercial-offers/search'
  },
  carts: {
    list: '/v1/carts',
    putInCart: '/v1/carts',
    changeCount: '/v1/carts/change',
    remove: '/v1/carts/{cartElemntId}'
  },
  administration: {
    regions: '/v1/configs/regions'
  },
  referral: {
    fetch: '/v1/referral',
    saveBankDetails: '/v1/referral/bank-details',
    updateBankDetails: 'v1/referral/bank-details/{Id}',
    userReferral: '/v1/referral/{userId}',
    getBankDetails: '/v1/referral/bank-details'
  },
  documents: {
    getDocuments: '/v1/documents/templates',
    saveDocuments: '/v2/documents/templates',
    getFilledDocuments: '/v1/partners/issues/documents',
    getDocumentsFile: '/v1/documents/templates/files/{fileId}',
    removeDocumentTemplate: '/v1/documents/templates/files/{fileId}',
    getUserDocuments: '/v1/user-documents',
    getDocumentById: '/v1/user-documents/{fileId}',
    getOrderDocuments: '/v2/orders/{orderId}/documents',
    getFilledDocumentId: '/v1/user-documents/{fileId}',
    getAllUserDocuments: '/v1/orders/documents',
    getOrdersDocumentsById: '/v1/user-documents/{fileId}',
    getOrdersTemplateDocuments: '/v1/documents/templates/for-customer',
    getOrdersTemplateDocumentsForPartners: '/v1/documents/templates/for-partner/{authUserId}',
    addTemplatesForOrder: '/v2/orders/{orderId}/templates',
    changeVisibility: '/v1/user-documents/{fileId}/visibility',
    checkSignIdentity: '/v1/integrations/kontur/sign/identity',
    getSignUrl: '/v1/integrations/kontur/sign/identity/auth-url',
    finishSignAuth: '/v1/integrations/kontur/sign/identity/auth-finish',
    signDocument: '/v1/electronic-document-management-system/upload-document',
  },
  warehouses: {
    fetchWarehouses: '/v1/commercial/warehouses',
    createWarehouse: '/v1/commercial/warehouses',
    fetchWarehouseById: '/v1/commercial/warehouses/{id}',
    getWarehouse: 'warehouses/single',
    updateWarehouse: '/v1/commercial/warehouses/{id}',
    fetchNomenclature: '/v1/commercial/warehouses/{id}/nomenclature',
    updateNomenclature: '/v1/commercial/warehouses/{id}/nomenclature',
    fetchInventory: '/v1/commercial/warehouses/{id}/inventory',
    updateInventory: '/v1/warehouse/{id}/inventory',
    warehousesCategory: 'v1/commercial/warehouses/{id}/inventory/categories',
    fetchOrders: '/v1/partners/orders/warehouses',
    fetchOrder: '/v1/partners/orders/warehouses/{id}',
    updateOrder: '/v1/partners/orders/warehouses/{id}',
    fetchOrderStatuses: '/v1/partners/orders/warehouses/statuses',
    fetchTransfers: '/v1/warehouses/{id}/transfers',
    fetchTransfersCategories: '/v1/warehouses/{id}/transfers/categories'
  },
  buildingStructures: {
    fetchCategories: '/v1/building-structures/categories',
    addCategory: '/v1/building-structures/categories',
    fetchCategorieById: '/v1/building-structures/categories/{id}',
    updateCategoryById: '/v1/building-structures/categories/{id}',
    removeCategoryById: '/v1/building-structures/categories/{id}',
    createComponent: '/v1/building-structures/categories/{id}/building-component',

    fetchComponentsById: '/v1/building-structures/building-components/{id}',
    updateComponentsById: '/v1/building-structures/building-components/{id}',
    removeComponentById: '/v1/building-structures/building-components/{id}',
    publishComponentById: '/v1/building-structures/building-components/{id}/action/publish',
    hideComponentById: '/v1/building-structures/building-components/{id}/action/hide',
    addStepToComponent: '/v1/building-structures/building-components/{id}/step',

    fetchStepById: '/v1/building-structures/building-components/steps/{id}',
    updateStepById: '/v1/building-structures/building-components/steps/{id}',
    removeStepById: '/v1/building-structures/building-components/steps/{id}',
    addSubStep: '/v1/building-structures/building-components/steps/{id}/sub-step',

    fetchSubStepById: '/v1/building-structures/building-components/steps/sub-steps/{id}',
    updateSubStepById: '/v1/building-structures/building-components/steps/sub-steps/{id}',
    removeSubStepById: '/v1/building-structures/building-components/steps/sub-steps/{id}',
    updateSubStepImage:
      '/v1/building-structures/building-components/steps/sub-steps/{id}/image/additional',
    removeSubStepImage:
      '/v1/building-structures/building-components/steps/sub-steps/{id}/image/additional/{imageId}',
    fetchProjectOptions: '/v1/building-structures/building-components/options/tree'
  },
  tenders: {
    fetchTenders: '/v1/tenders',
    fetchTender: '/v1/tenders/{id}',
    fetchResponse: '/v1/tenders/applications/{id}',
    fetchApplications: '/v1/tenders/{materialsTenderId}/applications',
    createApplications: '/v1/tenders/{materialsTenderId}/applications',
    stopTender: '/v1/tenders/{materialsTenderId}/actions/stop',
    resumeTender: '/v1/tenders/{materialsTenderId}/actions/resume',
    cancelTender: '/v1/tenders/{materialsTenderId}/actions/cancel',
    applicationDecline: '/v1/tenders/applications/{materialsTenderApplicationsId}/actions/decline',
    finishModeration: '/v1/tenders/{materialsTenderApplicationsId}/actions/finish-moderation',
    fetchDocumentsForTenders: '/v1/tenders/applications/{materialsTenderApplicationsId}/documents',
    createDocumentsForTenders: '/v1/tenders/{materialsTenderApplicationsId}/documents',
    fetchTendersResult: '/v1/tenders/{materialsTenderId}/results',
    fetchTendersAggregatedResult: '/v1/tenders/{materialsTenderId}/results/aggregated'
  },
  engineering: {
    fetchEngineeringProjects: '/v1/engineering/projects/templates',
    fetchEngineeringProject: '/v1/engineering/projects/templates/{id}',
    createDraftEngineeringProjects: '/v1/engineering/projects/templates',
    featchEngineeringProjectsConfiguration: '/v1/engineering/projects/templates/{id}/configuration',
    saveDataOnFirstStep: '/v1/engineering/projects/templates/{id}/configuration',
    featchEngineeringProjectsConfigurationByFloars: '/v1/engineering/projects/templates/options',
    featchEngineeringProjectsSpecification: '/v1/engineering/projects/{id}/specification'
  },
  konturIntegration: {
    getDiadocStatus: '/v1/integrations/kontur/diadoc/authorization/status',
    getSignStatus: 'v1/integrations/kontur/sign/identity',
    getDiadocAuthorizationLink: 'v1/integrations/kontur/diadoc/authorization/auth-url',
    getSignAuthorizationLink: 'v1/integrations/kontur/sign/identity/auth-url',
    finishDiadocAuth: 'v1/integrations/kontur/diadoc/authorization/action/finish?code={code}'
  },
  files: {
    getFileUrl: '/v1/files/{fileId}',
    upload: '/v1/files',
  }
};
