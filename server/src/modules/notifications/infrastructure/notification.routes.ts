import { Router } from "express";
import { authMiddleware } from "../../../middleware/auth.middleware.js";
import { authorizedRoles } from "../../../middleware/role.middleware.js";
import { strictLimiter } from "../../../middleware/ratelimit.middleware.js";
import { NotificationController } from "./NotificationController.js";
import { weeklyReportService } from "./notification.container.js";

const controller = new NotificationController(weeklyReportService);
const router: Router = Router();

router.post(
    "/weekly-report",
    strictLimiter,
    authMiddleware,
    authorizedRoles(["principal", "admin"]),
    controller.sendWeeklyReport
);

export default router;