import {request} from "./api";
import {API_ROUTES} from "../../config";
import {IProjectShareFilter, IProjectSharePreview} from "../../store/projects/root/types";

export const portfoliosApi = {
    getSharesList: (filter: IProjectShareFilter) =>
        request.get<IProjectSharePreview[]>(API_ROUTES.portfolio.getSharesList, filter),

};