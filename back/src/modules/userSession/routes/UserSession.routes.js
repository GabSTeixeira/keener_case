import { Router } from "express";
import { ExpressAsyncHandler } from "../../../error/ExpressAsyncHandler.js"
import { CreateUserController } from "../useCases/createUserUseCase/CreateUserController.js";
import { UserLoginController } from "../useCases/userLoginUseCase/UserLoginController.js";
import { UserLogoutController } from "../useCases/userLogoutUseCase/UserLogoutController.js";
import { RefreshTokenController } from "../useCases/refreshTokenUseCase/RefreshTokenController.js";

const createUserController = new CreateUserController()
const userLoginController = new UserLoginController()
const userLogoutController = new UserLogoutController()
const refreshTokenController = new RefreshTokenController()

export const UserSessionRoutes = Router()

UserSessionRoutes.post('/register', ExpressAsyncHandler(createUserController.handle))
UserSessionRoutes.post('/login', ExpressAsyncHandler(userLoginController.handle))
UserSessionRoutes.post('/logout', ExpressAsyncHandler(userLogoutController.handle))
UserSessionRoutes.get('/refresh-token', ExpressAsyncHandler(refreshTokenController.handle))
