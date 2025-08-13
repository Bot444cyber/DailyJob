import bcrypt from "bcrypt";
import GenerateToken from "../Config/GenerateToken";
import PrismaInstance from "../Config/PrismaInstance";

// Interface
interface IToken {
    name: string;
    role: string;
    userId: number;
}

class Auth {
    public static instance = new Auth();

    constructor() {
        // Defualt Constructor
    }

    public async login(email: string, password: any): Promise<any> {
        try {
            if(!email || !password) {
                console.log("Email and password are required");
                return false;
            }

            const user = await PrismaInstance.user.findUnique({
                where: { email }
            });

            if (!user) {
                console.log("User not found");
                return false;
            }

            // Verify HashedPassword
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                console.log("Invalid password");
                return false;
            }

            // Get User Data
            const tokenData: IToken = {
                name: user.name || '',
                role: user.role,
                userId: user.id
            };

            // Return Token
            return { status: true, message: "Login successful", token: GenerateToken(tokenData) };
        } 
        catch (error) {
            throw new Error(`Login failed: ${error}`);
        }
    }
}

export { Auth, IToken };

