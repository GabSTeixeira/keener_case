import { Router } from "express";
import { CreateProductController } from "../useCases/createProductUseCase/CreateProductController.js";
import { ListProductController } from "../useCases/listProductsUseCase/ListProductController.js";
import { UpdateProductStockController } from "../useCases/updateProductStockUseCase/UpdateProductStockController.js";
import { DeleteProductController } from "../useCases/deleteProductUseCase/DeleteProductController.js";
import { ExpressAsyncHandler } from "../../../error/ExpressAsyncHandler.js";
import { GetProductByIdController } from "../useCases/getProductByIdUseCase/GetProductByIdController.js";

const createProductController = new CreateProductController()
const listProductController = new ListProductController()
const getProductByIdController = new GetProductByIdController()
const updateProductStockController = new UpdateProductStockController()
const deleteProductController = new DeleteProductController()

export const ProductRoutes = Router()

ProductRoutes.post('/', ExpressAsyncHandler(createProductController.handle))
ProductRoutes.get('/', ExpressAsyncHandler(listProductController.handle))
ProductRoutes.get('/:productId', ExpressAsyncHandler(getProductByIdController.handle))
ProductRoutes.patch('/stock/:productId', ExpressAsyncHandler(updateProductStockController.handle))
ProductRoutes.delete('/:productId', ExpressAsyncHandler(deleteProductController.handle))
