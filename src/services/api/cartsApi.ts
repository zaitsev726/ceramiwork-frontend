import { request } from './api';
import { API_ROUTES } from 'config';
import {ICartData} from "store/carts/types";

export const cartsApi = {
  fetchList: () => request.get<ICartData[]>(API_ROUTES.carts.list),
  changeCount: (params: object) => request.post<ICartData[]>(API_ROUTES.carts.changeCount, params),
  remove: (cartElemntId: string) =>
    request.delete<ICartData[]>(API_ROUTES.carts.remove.replace('{cartElemntId}', cartElemntId)),
  // deprecated
  putInCart: (params: any) => request.post<void>(API_ROUTES.carts.putInCart, params)
};
