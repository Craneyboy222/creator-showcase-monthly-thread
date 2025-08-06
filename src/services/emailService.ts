import nodemailer from 'nodemailer';
import { logger } from '../utils/logger';

class EmailService {
  private transporter;

  constructor() {
    this.transporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: +process.env.SMTP_PORT!,
      secure: false,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  async sendEmail(to: string, subject: string, text: string) {
    try {
      await this.transporter.sendMail({ from: process.env.SMTP_FROM, to, subject, text });
    } catch (error) {
      logger.error('Error sending email', error);
      throw new Error('Email sending failed');
    }
  }
}

export const emailService = new EmailService();