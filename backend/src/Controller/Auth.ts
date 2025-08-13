import OTP from '../Service/OTP';
import { Auth } from '../Module/Auth';
import { Request, Response } from 'express';
import PrismaInstance from '../Config/PrismaInstance';

export const login = async (req: Request, res: Response) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: false, message: 'Email and password are required' });
        }

        // Authenticate user
        const Login = await Auth.instance.login(email, password);
        if(!Login.status) {
            return res.status(401).json({ status: false, message: 'Invalid email or password' });
        }

        // Return success response with token
        return res.json({ status: true, message: 'Login successful', token: Login.token });
    } 
    catch (error) {
        console.error('Error during login:', error);
        return res.status(500).json({ status: false, message: 'Internal server error' });
    }
}

export const VerifyEmailByOTP = async(req: Request, res: Response) => {
    try {
        if(!req.body.email) {
            return res.json({ status: false, message: 'Email is required.' })
        }

        const existingEmail = await PrismaInstance.authOtp.findUnique({
            where: { eamil: req.body.email },
        });
        if(existingEmail) {
            const generatedOTP = await OTP.SetupOTP(req.body.email);
            if(!generatedOTP) {
                return res.json({ status: false, message: 'OTP is not genrated.'});
            }

            const resp = await PrismaInstance.authOtp.update({
                where: { eamil: req.body.email },
                data: {
                    otp: parseInt(generatedOTP),
                    updatedAt: new Date() 
                }
            });

            if(!resp) {
                return res.json({ status: false, message: 'Unable to update otp.' })
            }

            return res.json({ status: true, message: 'OTP is updated.' });
        }

        const existingUserCheck = await PrismaInstance.user.findFirst({
            where: {
                email: req.body.eamil
            }
        });
        if(existingUserCheck) {
            return res.json({ status: false, message: 'User already register.' })
        }

        const generatedOTP = await OTP.SetupOTP(req.body.email);
        if(!generatedOTP) {
            return res.json({ status: true, message: 'OTP is not genrated.'});
        }

        const response = await PrismaInstance.authOtp.create({
            data: {
                eamil: req.body.email,
                otp: parseInt(generatedOTP)
            }
        });
        if(!response) {
            return res.json({ stataus: true, message: 'Failed to insert data.' })
        }

        // Return the otp success message...
        return res.json({ status: true, message: 'OTP is generated.', data: generatedOTP });
    } 
    catch (error) {
        console.log("Error :- ", error);
        return res.json({ status: false, message: 'Internal Server Issue' })    
    }
}

