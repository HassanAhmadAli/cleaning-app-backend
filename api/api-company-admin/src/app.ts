
import express from "express";
import type {
    Request,
    Response,
    NextFunction,
} from "express";
import cors from "cors";
import helmet from "helmet"
import morgan from "morgan";
import cookieParser from "cookie-parser";
import { env, errorHandler } from "@spark/lib-shared";
import bodyParser from "body-parser";
import { AuthRoute } from "./routes/auth.route.js";
import { Profilrouter } from "./routes/profile.route.js";
import { CompanysMangementroute } from "./routes/companysMangement.route.js"
import { EmployeeManagementroute } from "./routes/employeeManagement.route.js"
import { Bunchrouter } from "./routes/bunch.route.js"
import { ServiceCompanyRoute } from "./routes/serviceCompany.route.js"
import { RefreshTokenrouter } from "./routes/RefreshToken.route.js"
import { BookedRoute } from "./routes/booked.route.js"

import path from "path"
export const app = express();
app.use(cors({
    origin: /^.*/
}))
app.use(
    helmet({
        hidePoweredBy: true,
    })
);
app.use(async (_req: Request, _res: Response, next: NextFunction) => {
    setTimeout(next, 0);
});
app.use(morgan("tiny"));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(express.static(env.SERVER_PUBLIC_DIRECTORY));
app.use(express.static(path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-company-admin/public/uploads/")))
app.use(bodyParser.urlencoded({ extended: false }));

//routes 
app.use('/api/Auth', AuthRoute)
app.use('/api/Account', Profilrouter)
app.use('/api/CompanyMangement', CompanysMangementroute)
app.use('/api/EmployeeMangement', EmployeeManagementroute)
app.use('/api/Bunch', Bunchrouter)
app.use('/api/Services', ServiceCompanyRoute)
app.use('/api/RefreshToken', RefreshTokenrouter)
app.use('/api/Booked', BookedRoute)
app.use(errorHandler);
