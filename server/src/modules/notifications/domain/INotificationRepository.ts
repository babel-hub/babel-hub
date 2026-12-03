import type {
    LogWeeklyReportInput,
    NotificationChannel,
    StudentWeeklySummary,
} from "./Notification.types.js";

export interface GetWeeklySummariesParams {
    schoolId: string;
    weekStart: string;
    courseId?: string;
    studentId?: string;
}

export interface INotificationRepository {
    getWeeklySummaries(params: GetWeeklySummariesParams): Promise<StudentWeeklySummary[]>;
    getAlreadySentStudentIds(
        schoolId: string,
        weekStart: string,
        channel: NotificationChannel
    ): Promise<Set<string>>;
    logDelivery(input: LogWeeklyReportInput): Promise<void>;
}