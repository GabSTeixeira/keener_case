import { UserRepository } from "./repository/user/UserRepository.js";
import { UserLoginService } from "./modules/userSession/useCases/userLoginUseCase/UserLoginService.js";
import { CreateUserService } from "./modules/userSession/useCases/createUserUseCase/CreateUserService.js";
import { RefreshTokenService } from "./modules/userSession/useCases/refreshTokenUseCase/RefreshTokenService.js";
import { ListProductLogsService } from "./modules/productLogs/useCases/listProductLogUseCase/ListProductLogsService.js";
import { CreateProductLogService } from "./modules/productLogs/useCases/createProductLogUseCase/CreateProductLogService.js";
import { CreateProductService } from "./modules/product/useCases/createProductUseCase/CreateProductService.js";
import { GetProductByIdService } from "./modules/product/useCases/getProductByIdUseCase/GetProductByIdService.js";
import { ListProductService } from "./modules/product/useCases/listProductsUseCase/ListProductService.js";
import { UpdateProductStockService } from "./modules/product/useCases/updateProductStockUseCase/UpdateProductStockService.js";
import { DeleteProductService } from "./modules/product/useCases/deleteProductUseCase/DeleteProductService.js";
import { ProductRepository } from "./repository/product/ProductRepository.js";
import { ProductLogRepository } from "./repository/productLog/ProductLogRepository.js";

const userRepository = new UserRepository()
const productRepository = new ProductRepository()
const productLogRepository = new ProductLogRepository()

const createProductLogService = new CreateProductLogService(productLogRepository)
const listProductLogsService = new ListProductLogsService(productLogRepository)

const createProductService = new CreateProductService(productRepository, createProductLogService)
const getProductByIdService = new GetProductByIdService(productRepository)
const listProductService = new ListProductService(productRepository)
const updateProductStockService = new UpdateProductStockService(productRepository, createProductLogService)
const deleteProductService = new DeleteProductService(productRepository, createProductLogService)

const createUserService = new CreateUserService(userRepository)
const userLoginService = new UserLoginService(userRepository)
const refreshTokenService = new RefreshTokenService(userRepository)

export const Container = {
    userRepository,
    productRepository,
    productLogRepository,
    listProductLogsService,
    createProductLogService,
    createProductService,
    listProductService,
    getProductByIdService,
    updateProductStockService,
    deleteProductService,
    createUserService,
    userLoginService,
    refreshTokenService
}
