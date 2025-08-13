import sendOTPEmail from '../Scripts/EmailService';
import { generateOTP, getOTPExpiry } from "../Scripts/OtpService";

class OTP {
    async SetupOTP(email: string) {
        try {
            // OTP generation and expiry setup
            const GenratedOTP = generateOTP();
            const OTPExpiry = getOTPExpiry();
            if(!GenratedOTP || !OTPExpiry) {
                console.error("Failed to generate OTP or set expiry");
                return false;
            }

            // Send OTP to email
            const emailSent = await sendOTPEmail(email, GenratedOTP);
            if(!emailSent) {
                console.error("Failed to send OTP email");
                return false;
            }

            return GenratedOTP;
        } 
        catch (error) {
            console.log("Error setting up OTP:", error);
        }
    }

    async isValidOTP(email: string, OTP: any) {
        if(!email || !OTP) {
            console.error("Email and OTP are required for validation");
            return false;
        }

        try {
            
        } 
        catch (error) {
            console.error("Error validating OTP:", error);
            return false;    
        }
    }
}

export default new OTP();