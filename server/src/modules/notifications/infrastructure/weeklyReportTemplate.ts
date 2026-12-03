import type { StudentWeeklySummary } from "../domain/Notification.types.js";

function escapeHtml(text: string): string {
    return text
        .replace(/&/g, "&")
        .replace(/</g, "<")
        .replace(/>/g, ">")
        .replace(/"/g, '"');
}

export function buildWeeklyReportHtml(
    summary: StudentWeeklySummary,
    weekStart: string
): string {
    return `
    <!DOCTYPE html>
    <html lang="es">
    <body style="margin:0;padding:24px 12px;background:#f8fafc;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;color:#0f172a;">
        <div style="max-width:520px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;">
            <div style="background:#9757FF;padding:18px 22px;color:#ffffff;">
                <p style="margin:0;font-size:12px;opacity:0.85;text-transform:uppercase;">${escapeHtml(summary.schoolName)}</p>
                <h1 style="margin:4px 0 0;font-size:18px;font-weight:700;">Resumen Semanal · BABEL</h1>
            </div>

            <div style="padding:22px;font-size:14px;line-height:1.5;color:#334155;">
                <p style="margin:0 0 12px;">
                    Hola <strong>${escapeHtml(summary.parentName)}</strong>,
                </p>
                <p style="margin:0 0 12px;">
                    Este es un mensaje de prueba del resumen semanal para
                    <strong>${escapeHtml(summary.studentName)}</strong>
                    (Curso <strong>${escapeHtml(summary.courseName)}</strong>), correspondiente a la semana del
                    <strong>${escapeHtml(weekStart)}</strong>.
                </p>
                <p style="margin:0;color:#64748b;font-size:13px;">
                    Próximamente incluiremos aquí el detalle de asistencia, calificaciones y observador.
                </p>
            </div>
        </div>
    </body>
    </html>`;
}