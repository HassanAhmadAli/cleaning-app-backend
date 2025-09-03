import { type Response, type NextFunction } from 'express';
import { type AuthRequest } from "@/middleware/auth.js";
import {  sendingMail, ObjectIDSchema,logger,AppError } from "@spark/lib-shared";
import { CompanyAdminModel,CompanyAdminInputSchema} from "@spark/lib-admin"

//zod schema
const RequestBodyParser = CompanyAdminInputSchema.pick({
    email: true,
});

export const updateEmail = async (req: AuthRequest, res: Response, next: NextFunction) => {
    const id = ObjectIDSchema.parse(req.id);
    const data = RequestBodyParser.parse(req.body);
    const check = await CompanyAdminModel.findOne({ email: data.email });
    if (check) {
        return next(new AppError("The email already exist", 409));
    }
    const resetCode = Math.floor(100000 + Math.random() * 900000);
    const info = await CompanyAdminModel.findByIdAndUpdate(id, {
        PendingEmail: data.email,
        'verificationPin.pin': resetCode,
        'verificationPin.expiresAt': Date.now() + 15 * 60 * 1000,
    }, { new: true })

    await sendingMail({
        from: 'env.email',
        to: data.email,
        subject: "Verification Code to update email for CFY Store(valid for 15 min)",
        text: `Hi ${info?.name},\nWe received a request to change the email on your CFY Account. \n ${resetCode} \n Enter this code to complete the change. \n Thanks for helping us keep your account secure.\n The CFY Team`,
    });
    logger.debug(`resetCode : ${resetCode}`);

    res.status(200).json({
        status: 'Success',
        message: "A code has been sent to the new email",
        Time: info?.verificationPin?.expiresAt,
    });
}
