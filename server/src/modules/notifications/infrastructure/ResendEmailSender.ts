import { Resend } from "resend";
import type { IEmailSender, SendEmailInput } from "../domain/IEmailSender.js";

export class ResendEmailSender implements IEmailSender {
    private readonly resend: Resend;
    private readonly from: string;
    private readonly testOverride?: string | undefined;

    constructor() {
        const apiKey = process.env.RESEND_API_KEY;
        if (!apiKey) {
            throw new Error("Missing RESEND_API_KEY environment variable");
        }

        this.resend = new Resend(apiKey);
        this.from = process.env.EMAIL_FROM ?? "BABEL <onboarding@resend.dev>";
        this.testOverride = process.env.EMAIL_TEST_OVERRIDE?.trim() || undefined;
    }

    async send({ to, subject, html }: SendEmailInput): Promise<{ messageId: string }> {
        const recipient = this.testOverride ?? to;
        const finalSubject = this.testOverride ? `[TEST → ${to}] ${subject}` : subject;

        const { data, error } = await this.resend.emails.send({
            from: this.from,
            to: recipient,
            subject: finalSubject,
            html,
        });

        if (error || !data) {
            throw new Error(error?.message ?? "Unknown Resend delivery error");
        }

        return { messageId: data.id };
    }
}