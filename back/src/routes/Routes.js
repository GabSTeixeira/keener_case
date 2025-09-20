import { Router } from "express";
import { UserSessionRoutes } from "../modules/userSession/routes/UserSession.routes.js";
import { ProductRoutes } from "../modules/product/routes/Product.routes.js";
import { ProductLogRoutes } from "../modules/productLogs/routes/ProductLog.routes.js";
import { VerifyToken } from "../middleware/VerifyToken.js";

export const Routes = Router()

Routes.use('/user-session', UserSessionRoutes)
Routes.use([VerifyToken])
Routes.use('/product', ProductRoutes)
Routes.use('/product-log', ProductLogRoutes)
