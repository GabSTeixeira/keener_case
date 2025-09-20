import { Router } from "express";
import { ListProductLogsController } from "../useCases/listProductLogUseCase/ListProductLogsController.js";
import { ExpressAsyncHandler } from "../../../error/ExpressAsyncHandler.js";

const listProductLogsController = new ListProductLogsController()

export const ProductLogRoutes = Router()

ProductLogRoutes.get('/', ExpressAsyncHandler(listProductLogsController.handle))
