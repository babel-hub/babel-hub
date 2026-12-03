import type { AuthUser } from "../../shared/domain/Shared.types.js";
import { requireAuth } from "../../shared/auth/requireAuth.js";
import { ForbiddenError, ValidationError } from "../../errors/domain/CustomErrors.js";
import type { IEmailSender } from "../domain/IEmailSender.js";
import type { INotificationRepository } from "../domain/INotificationRepository.js";
import type {
    SendWeeklyReportPayload,
    WeeklyReportBatchResult,
} from "../domain/Notification.types.js";
import { buildWeeklyReportHtml } from "../infrastructure/weeklyReportTemplate.js";

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const RESEND_DELAY_MS = 550; // Respects Resend's default 2 requests/second limit

function sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
}

function getCurrentMondayBogota(): string {
    const nowBogota = new Date(
        new Date().toLocaleString("en-US", { timeZone: "America/Bogota" })
    );
    const day = nowBogota.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    nowBogota.setDate(nowBogota.getDate() + diffToMonday);

    const yyyy = nowBogota.getFullYear();
    const mm = String(nowBogota.getMonth() + 1).padStart(2, "0");
    const dd = String(nowBogota.getDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
}

export class WeeklyReportService {
    constructor(
        private readonly notificationRepository: INotificationRepository,
        private readonly emailSender: IEmailSender
    ) {}

    async sendWeeklyEmails(
        payload: SendWeeklyReportPayload,
        authUser: AuthUser
    ): Promise<WeeklyReportBatchResult> {
        const auth = requireAuth(authUser);
        if (auth.userRole !== "principal" && auth.userRole !== "admin") {
            throw new ForbiddenError("No tienes permisos para enviar reportes semanales");
        }

        if (payload.weekStart && !DATE_REGEX.test(payload.weekStart)) {
            throw new ValidationError("weekStart debe tener formato YYYY-MM-DD");
        }

        return this.dispatchForSchool(auth.userSchoolId, payload, auth.userId);
    }

    async dispatchForSchool(
        schoolId: string,
        payload: SendWeeklyReportPayload,
        sentBy: string | null
    ): Promise<WeeklyReportBatchResult> {
        const weekStart = payload.weekStart ?? getCurrentMondayBogota();
        if (!payload.courseId || !payload.studentId) throw new ValidationError("El id del curso y el estudiante son obligatorios");


        const [summaries, alreadySentIds] = await Promise.all([
            this.notificationRepository.getWeeklySummaries({
                schoolId: schoolId,
                weekStart: weekStart,
                courseId: payload.courseId,
                studentId: payload.studentId
            }),
            this.notificationRepository.getAlreadySentStudentIds(
                schoolId,
                weekStart,
                "email"
            ),
        ]);

        const result: WeeklyReportBatchResult = {
            weekStart,
            totalEligible: summaries.length,
            sent: 0,
            skippedAlreadySent: 0,
            skippedNoEmail: 0,
            failed: 0,
            errors: [],
        };

        for (const summary of summaries) {
            const email = summary.parentEmail?.trim();
            if (!email) {
                result.skippedNoEmail++;
                continue;
            }

            if (!payload.force && alreadySentIds.has(summary.studentId)) {
                result.skippedAlreadySent++;
                continue;
            }

            const subject = `Resumen semanal de ${summary.studentName} (${weekStart})`;
            const html = buildWeeklyReportHtml(summary, weekStart);

            try {
                const { messageId } = await this.emailSender.send({
                    to: email,
                    subject,
                    html,
                });

                await this.notificationRepository.logDelivery({
                    schoolId,
                    studentId: summary.studentId,
                    parentEmail: email,
                    weekStart,
                    channel: "email",
                    status: "sent",
                    providerMessageId: messageId,
                    sentBy,
                });

                result.sent++;
            } catch (err: unknown) {
                const errorMessage =
                    err instanceof Error ? err.message : "Error enviando correo";

                await this.notificationRepository.logDelivery({
                    schoolId,
                    studentId: summary.studentId,
                    parentEmail: email,
                    weekStart,
                    channel: "email",
                    status: "failed",
                    errorMessage,
                    sentBy,
                });

                result.failed++;
                result.errors.push({
                    studentId: summary.studentId,
                    email,
                    error: errorMessage,
                });
            }

            await sleep(RESEND_DELAY_MS);
        }

        return result;
    }
}