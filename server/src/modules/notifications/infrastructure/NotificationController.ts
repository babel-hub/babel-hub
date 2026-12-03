import type { NextFunction, Response } from "express";
import type { AuthenticatedRequest } from "../../../middleware/auth.middleware.js";
import { getAuthUser } from "../../shared/auth/getAuthUser.js";
import type { WeeklyReportService } from "../application/WeeklyReportService.js";

export class NotificationController {
    constructor(private readonly weeklyReportService: WeeklyReportService) {}

    sendWeeklyReport = async (
        request: AuthenticatedRequest,
        response: Response,
        next: NextFunction
    ) => {
        try {
            const authUser = getAuthUser(request);
            const { courseId, studentId, weekStart, force } = request.body ?? {};

            const result = await this.weeklyReportService.sendWeeklyEmails(
                { courseId, studentId, weekStart, force },
                authUser
            );

            response.status(200).json({ result });
        } catch (error) {
            next(error);
        }
    };
}