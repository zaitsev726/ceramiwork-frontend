import { request } from './api';
import { API_ROUTES } from 'config';

export const warehouseApi = {
  fetchWarehouses: () => request.get<void>(API_ROUTES.warehouses.fetchWarehouses),
  createWarehouse: (data: any) => request.post<void>(API_ROUTES.warehouses.createWarehouse, data),
  fetchWarehouseById: (id: string) =>
    request.get<void>(API_ROUTES.warehouses.fetchWarehouseById.replace('{id}', id)),
  getWarehouse: () => request.get<void>(API_ROUTES.warehouses.getWarehouse),
  updateWarehouse: (id: string, data) =>
    request.put<void>(API_ROUTES.warehouses.updateWarehouse.replace('{id}', id), data),
  fetchNomenclature: (id: string, data) =>
    request.get<void>(API_ROUTES.warehouses.fetchNomenclature.replace('{id}', id), data),
  updateNomenclature: (id: string, data) =>
    request.post<void>(API_ROUTES.warehouses.fetchNomenclature.replace('{id}', id), data),
  fetchInventory: (id: string, data) =>
    request.get<void>(API_ROUTES.warehouses.fetchInventory.replace('{id}', id), data),
  updateInventory: (id: string, data) =>
    request.post<void>(API_ROUTES.warehouses.updateInventory.replace('{id}', id), data),
  warehousesCategory: (id: string) =>
    request.get<void>(API_ROUTES.warehouses.warehousesCategory.replace('{id}', id)),
  fetchOrders: (data: any) => request.get<void>(API_ROUTES.warehouses.fetchOrders, data),
  fetchOrder: (id: string) =>
    request.get<void>(API_ROUTES.warehouses.fetchOrder.replace('{id}', id)),
  updateOrder: (id: string, data) =>
    request.patch<void>(API_ROUTES.warehouses.updateOrder.replace('{id}', id), data),
  fetchOrderStatuses: () => request.get<void>(API_ROUTES.warehouses.fetchOrderStatuses),
  fetchTransfers: (id: string, data) =>
    request.get<void>(API_ROUTES.warehouses.fetchTransfers.replace('{id}', id), data),
  fetchTransfersCategories: (id: string) =>
    request.get<void>(API_ROUTES.warehouses.fetchTransfersCategories.replace('{id}', id))
};
