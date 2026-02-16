import nodemailer from "nodemailer";

export interface EmailConfig {
  host: string;
  port: number;
  secure: boolean;
  auth: {
    user: string;
    pass: string;
  };
}

export class EmailService {
  private transporter: nodemailer.Transporter;

  constructor() {
    // Get email config from environment variables
    const emailConfig: EmailConfig = {
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: parseInt(process.env.SMTP_PORT || "587"),
      secure: process.env.SMTP_SECURE === "true",
      auth: {
        user: process.env.SMTP_USER || "",
        pass: process.env.SMTP_PASS || "",
      },
    };

    if (!emailConfig.auth.user || !emailConfig.auth.pass) {
      console.warn("Email credentials not configured. Email functionality will be disabled.");
      console.warn("Set SMTP_HOST, SMTP_PORT, SMTP_USER, and SMTP_PASS environment variables.");
    }

    this.transporter = nodemailer.createTransport(emailConfig);
  }

  async sendMonthlyReport(
    clientName: string,
    recipients: string[],
    pdfBuffer: Buffer,
    reportDate: string
  ): Promise<void> {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log("Email not configured. Skipping email send.");
      return;
    }

    const mailOptions = {
      from: `"Influencer Dashboard" <${process.env.SMTP_USER}>`,
      to: recipients.join(", "),
      subject: `${clientName} - Monthly Influencer Report (${reportDate})`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #92400e;">Monthly Influencer Activity Report</h2>
          <p>Hi there,</p>
          <p>Please find attached the monthly influencer activity report for <strong>${clientName}</strong> for the period: <strong>${reportDate}</strong>.</p>

          <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #92400e;">Report Highlights</h3>
            <p style="margin: 5px 0;">This automated report includes:</p>
            <ul style="margin: 10px 0;">
              <li>Campaign performance metrics</li>
              <li>Influencer engagement statistics</li>
              <li>Content performance overview</li>
              <li>Top performers analysis</li>
            </ul>
          </div>

          <p>If you have any questions about this report, please don't hesitate to reach out.</p>

          <p>Best regards,<br>
          <strong>Influencer Dashboard Team</strong></p>

          <hr style="border: none; border-top: 1px solid #e5e7eb; margin: 30px 0;">
          <p style="font-size: 12px; color: #6b7280;">
            This is an automated email. Please do not reply to this message.
          </p>
        </div>
      `,
      attachments: [
        {
          filename: `${clientName} - ${reportDate} - Report.pdf`,
          content: pdfBuffer,
          contentType: "application/pdf",
        },
      ],
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log("Email sent successfully:", info.messageId);
    } catch (error) {
      console.error("Error sending email:", error);
      throw error;
    }
  }

  async sendDataRefreshNotification(
    clientName: string,
    recipients: string[],
    changes: {
      newInfluencers: number;
      updatedMetrics: number;
      significantChanges: string[];
    }
  ): Promise<void> {
    if (!process.env.SMTP_USER || !process.env.SMTP_PASS) {
      console.log("Email not configured. Skipping email send.");
      return;
    }

    const mailOptions = {
      from: `"Influencer Dashboard" <${process.env.SMTP_USER}>`,
      to: recipients.join(", "),
      subject: `${clientName} - Data Refresh Complete`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #92400e;">Data Refresh Completed</h2>
          <p>Hi there,</p>
          <p>The data refresh for <strong>${clientName}</strong> has completed successfully.</p>

          <div style="background: #f0fdf4; padding: 15px; border-radius: 8px; margin: 20px 0; border-left: 4px solid #22c55e;">
            <h3 style="margin-top: 0; color: #166534;">Update Summary</h3>
            <ul style="margin: 10px 0;">
              <li><strong>${changes.newInfluencers}</strong> new influencers added</li>
              <li><strong>${changes.updatedMetrics}</strong> metrics updated</li>
            </ul>
          </div>

          ${
            changes.significantChanges.length > 0
              ? `
          <div style="background: #fef3c7; padding: 15px; border-radius: 8px; margin: 20px 0;">
            <h3 style="margin-top: 0; color: #92400e;">Significant Changes</h3>
            <ul style="margin: 10px 0;">
              ${changes.significantChanges.map((change) => `<li>${change}</li>`).join("")}
            </ul>
          </div>
          `
              : ""
          }

          <p>View the updated dashboard at: <a href="${process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000"}" style="color: #2563eb;">Dashboard Link</a></p>

          <p>Best regards,<br>
          <strong>Influencer Dashboard Team</strong></p>
        </div>
      `,
    };

    try {
      const info = await this.transporter.sendMail(mailOptions);
      console.log("Notification email sent successfully:", info.messageId);
    } catch (error) {
      console.error("Error sending notification email:", error);
      throw error;
    }
  }

  async testConnection(): Promise<boolean> {
    try {
      await this.transporter.verify();
      console.log("Email server connection successful");
      return true;
    } catch (error) {
      console.error("Email server connection failed:", error);
      return false;
    }
  }
}

export const emailService = new EmailService();
