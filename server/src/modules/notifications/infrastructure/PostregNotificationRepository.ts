import { pool } from "../../../db/index.js";
import type {
    GetWeeklySummariesParams,
    INotificationRepository,
} from "../domain/INotificationRepository.js";
import type {
    LogWeeklyReportInput,
    NotificationChannel,
    StudentWeeklySummary,
} from "../domain/Notification.types.js";

export class PostgresNotificationRepository implements INotificationRepository {
    async getWeeklySummaries({
                                 schoolId,
                                 courseId,
                                 studentId,
                             }: GetWeeklySummariesParams): Promise<StudentWeeklySummary[]> {
        const result = await pool.query(
            `
                SELECT
                    s.id AS student_id,
                    CONCAT_WS(' ', sp.first_name, sp.first_last_name) AS student_name,
                    COALESCE(c.name, 'Sin curso') AS course_name,
                    sc.name AS school_name,
                    pp.email AS parent_email,
                    COALESCE(
                            NULLIF(CONCAT_WS(' ', pp.first_name, pp.first_last_name), ''),
                            'Acudiente'
                    ) AS parent_name
                FROM student s
                    JOIN profile sp ON sp.id = s.profile_id
                    JOIN school sc ON sc.id = sp.school_id
                    LEFT JOIN course c ON c.id = s.course_id
                    LEFT JOIN parent_student ps ON ps.student_id = s.id
                    LEFT JOIN parent par ON par.id = ps.parent_id
                    LEFT JOIN profile pp ON pp.id = par.profile_id
                WHERE sp.school_id = $1
                  AND sp.is_active = true
                  AND ($2::uuid IS NULL OR c.id = $2)
                  AND ($3::uuid IS NULL OR s.id = $3)
                ORDER BY student_name
                    LIMIT 5
            `,
            [schoolId, courseId ?? null, studentId ?? null]
        );

        return result.rows.map((row) => ({
            studentId: row.student_id,
            studentName: row.student_name,
            courseName: row.course_name,
            schoolName: row.school_name,
            parentEmail: row.parent_email,
            parentName: row.parent_name,
            absences: 0,
            lates: 0,
            excused: 0,
            periodAverage: null,
            subjectsAtRisk: [],
            infractions: [],
        }));
    }

    async getAlreadySentStudentIds(
        _schoolId: string,
        _weekStart: string,
        _channel: NotificationChannel
    ): Promise<Set<string>> {
        // Temporary no-op for testing before creating weekly_report_log
        return new Set();
    }

    async logDelivery(input: LogWeeklyReportInput): Promise<void> {
        // Temporary console log for testing before creating weekly_report_log
        console.log("[WeeklyReport]", {
            studentId: input.studentId,
            email: input.parentEmail,
            status: input.status,
            messageId: input.providerMessageId ?? null,
            error: input.errorMessage ?? null,
        });
    }
}