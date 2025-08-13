import dotenv from 'dotenv';
import nodemailer from 'nodemailer';
import { Transporter } from 'nodemailer';
import { SentMessageInfo } from 'nodemailer/lib/smtp-transport';

// Load environment variables from .env file
dotenv.config();

// Define interface for email configuration
interface EmailConfig {
  service: string;
  auth: {
    user: string | undefined;
    pass: string | undefined;
  };
}

// Email service configuration with type safety
const transporter: Transporter<SentMessageInfo> = nodemailer.createTransport({
  service: process.env.EMAIL_SERVICE || 'gmail',
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS
  }
} as EmailConfig);

// Define interface for email options
interface MailOptions {
  from: string;
  to: string;
  subject: string;
  html: string;
}

async function sendOTPEmail(email: string, otp: any): Promise<boolean> {
  if (!email || !otp) {
    throw new Error('Email and OTP are required');
  }

  const mailOptions: MailOptions = {
    from: `CODEJOBSDAILY <${process.env.EMAIL_USER}>`,
    to: email,
    subject: 'Your OTP for Registration - CODEJOBSDAILY',
    html: `
    <!DOCTYPE html>
    <html>
    <head>
      <style>
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600&display=swap');
        body { margin: 0; padding: 0; background-color: #f5f7fa; }
        .container { 
          max-width: 600px; 
          margin: 20px auto; 
          font-family: 'Poppins', Arial, sans-serif;
        }
        .card {
          background: white;
          border-radius: 12px;
          overflow: hidden;
          box-shadow: 0 5px 15px rgba(0,0,0,0.05);
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 25px rgba(0,0,0,0.1);
        }
        .header {
          background: linear-gradient(135deg, #2563eb, #1e40af);
          padding: 25px;
          text-align: center;
          color: white;
        }
        .logo {
          font-size: 24px;
          font-weight: 600;
          margin-bottom: 10px;
        }
        .content {
          padding: 30px;
          color: #4b5563;
        }
        .otp-container {
          margin: 25px 0;
          text-align: center;
        }
        .otp-box {
          display: inline-block;
          background: #f8fafc;
          padding: 15px 25px;
          font-size: 28px;
          font-weight: 600;
          letter-spacing: 3px;
          color: #1e40af;
          border-radius: 8px;
          border-left: 4px solid #2563eb;
          box-shadow: 0 2px 10px rgba(37, 99, 235, 0.1);
          animation: pulse 2s infinite;
          transition: all 0.3s ease;
        }
        .otp-box:hover {
          transform: scale(1.03);
          box-shadow: 0 4px 15px rgba(37, 99, 235, 0.2);
        }
        @keyframes pulse {
          0% { border-left-color: #2563eb; }
          50% { border-left-color: #1e40af; }
          100% { border-left-color: #2563eb; }
        }
        .footer {
          padding: 20px;
          text-align: center;
          font-size: 12px;
          color: #9ca3af;
          border-top: 1px solid #e5e7eb;
        }
        .button {
          display: inline-block;
          background: #2563eb;
          color: white;
          padding: 12px 30px;
          text-decoration: none;
          border-radius: 8px;
          font-weight: 500;
          margin-top: 15px;
          transition: all 0.3s ease;
        }
        .button:hover {
          background: #1e40af;
          transform: translateY(-2px);
          box-shadow: 0 5px 15px rgba(37, 99, 235, 0.3);
        }
        .note {
          font-size: 14px;
          color: #6b7280;
          margin-top: 30px;
        }
      </style>
    </head>
    <body>
      <div class="container">
        <div class="card">
          <div class="header">
            <div class="logo">CODEJOBSDAILY</div>
            <h2 style="margin:0; font-weight:500;">Your Verification Code</h2>
          </div>
          
          <div class="content">
            <p>Hello,</p>
            <p>Thank you for registering with CODEJOBSDAILY. Please use the following OTP to complete your verification:</p>
            
            <div class="otp-container">
              <div class="otp-box">${otp}</div>
            </div>
            
            <p class="note">This code will expire in 10 minutes. If you didn't request this, please ignore this email.</p>
          </div>
          
          <div class="footer">
            <p>© ${new Date().getFullYear()} CODEJOBSDAILY. All rights reserved.</p>
            <p>Need help? Contact us at support@codejobsdaily.com</p>
          </div>
        </div>
      </div>
    </body>
    </html>
    `
  };

  try {
    await transporter.sendMail(mailOptions);
    return true;
  } catch (error: unknown) {
    console.error('Error sending OTP email:', error instanceof Error ? error.message : error);
    return false;
  }
}

export default sendOTPEmail;