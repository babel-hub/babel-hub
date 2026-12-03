import { ResendEmailSender } from "./ResendEmailSender.js";
import { WeeklyReportService } from "../application/WeeklyReportService.js";
import { PostgresNotificationRepository } from "./PostregNotificationRepository.js";

const notificationRepository = new PostgresNotificationRepository();
const emailSender = new ResendEmailSender();

export const weeklyReportService = new WeeklyReportService(
    notificationRepository,
    emailSender
);