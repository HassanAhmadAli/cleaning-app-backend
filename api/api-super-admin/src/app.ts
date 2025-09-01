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
import { Authrouter } from "@/routes/auth.route.js"
import { Profilrouter } from "@/routes/profile.route.js"//RegionManagementrouter
import { RegionManagementrouter } from "@/routes/regionManagement.route.js"
import { CustomerManagementrouter } from "@/routes/customerManagement.route.js"
import { CompanyManagementrouter } from "@/routes/companyManagement.route.js"
import { RefreshTokenrouter } from "@/routes/RefreshToken.route.js"
import path from "path";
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
app.use(express.static(path.join(env.SERVER_IMAGE_DIRECTORY, "/api/api-super-admin/public/uploads/")))

app.use(bodyParser.urlencoded({ extended: false }));
//routes 
app.use('/api/Auth', Authrouter)
app.use('/api/Account', Profilrouter)
app.use('/api/RegoinManagement', RegionManagementrouter)
app.use('/api/CompanyManagement', CompanyManagementrouter)
app.use('/api/CustomerManagement', CustomerManagementrouter)
app.use('/api/RefreshToken', RefreshTokenrouter)
app.use(errorHandler);