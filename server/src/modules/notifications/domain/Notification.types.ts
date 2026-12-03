export type NotificationChannel = "email" | "whatsapp";

export interface SendWeeklyReportPayload {
    courseId?: string;
    studentId?: string;
    weekStart?: string;
    force?: boolean;
}

export interface SubjectAtRisk {
    subjectName: string;
    grade: number;
}

export interface WeeklyInfractionItem {
    occurredAt: string;
    typeName: string;
    description: string;
}

export interface StudentWeeklySummary {
    studentId: string;
    studentName: string;
    courseName: string;
    schoolName: string;
    parentEmail: string | null;
    parentName: string;
    absences: number;
    lates: number;
    excused: number;
    periodAverage: number | null;
    subjectsAtRisk: SubjectAtRisk[];
    infractions: WeeklyInfractionItem[];
}

export interface LogWeeklyReportInput {
    schoolId: string;
    studentId: string;
    parentEmail: string;
    weekStart: string;
    channel: NotificationChannel;
    status: "sent" | "failed";
    providerMessageId?: string | null;
    errorMessage?: string | null;
    sentBy: string | null;
}

export interface WeeklyReportBatchResult {
    weekStart: string;
    totalEligible: number;
    sent: number;
    skippedAlreadySent: number;
    skippedNoEmail: number;
    failed: number;
    errors: Array<{
        studentId: string;
        email: string;
        error: string;
    }>;
}