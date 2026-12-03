export interface SendEmailInput {
    to: string;
    subject: string;
    html: string;
}

export interface IEmailSender {
    send(input: SendEmailInput): Promise<{ messageId: string }>;
}