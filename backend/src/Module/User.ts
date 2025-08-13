import PrismaInstance from "../Config/PrismaInstance";

// Interface Operation's
interface IUser {
    name: string;
    email: string;
    role?: string;
    hashedPassword: string;
}

interface IUpdate {
    name?: string;     
    email?: string;    
    password?: any;
    role?: string; 
}

interface IUserOperations {
    listUsers(): Promise<User[]>;
    deleteUser(id: number): Promise<boolean>;
    createUser(userData: IUser): Promise<User>;
    getUser(id: number): Promise<User | undefined>;
    updateUser(id: number, updates: IUpdate): Promise<User>;
}

// Class's
class User {
    private static UserInstance: User | undefined;

    protected name: string;
    protected email: string;
    protected role?: string;
    protected hashedPassword: string;

    protected constructor(name: string, email: string, hashedPassword: string, role?: string) {
        this.role = role ? role : 'user';
        this.name = name;
        this.email = email;
        this.hashedPassword = hashedPassword;
    }

    public static getInstance(name: string, email: string, hashedPassword: string, role?: string): User {
        if(!name || !email || !hashedPassword) {
            throw new Error("Missing required fields: name, email, or hashedPassword");
        }

        if(!this.UserInstance) {
            this.UserInstance = new User(name, email, hashedPassword);
        }

        return this.UserInstance;
    }

    public getRole(): string | undefined {
        return this.role;
    }

    public getName(): string {
        return this.name;
    }

    public getEmail(): string {
        return this.email;
    }

    public getHashedPassword() {
        return this.hashedPassword;
    }

    public getInstance(): User {
        return this;
    }
}

class Admin extends User {
    private static AdminInstance: Admin;

    protected constructor(name: string, email: string, hashedPassword: string) {
        super(name, email, hashedPassword, 'admin');
    }

    public getRole(): string {
        return 'admin';
    }

    public static getInstance(name: string, email: string, hashedPassword: string): Admin {
        if(!name || !email || !hashedPassword) {
            throw new Error("Missing required fields: name, email, or hashedPassword");
        }

        if(!this.AdminInstance) {
            this.AdminInstance = new Admin(name, email, hashedPassword);
        }

        return this.AdminInstance;
    }
}

class UserOperation implements IUserOperations {
    private static UserOperation: UserOperation;

    constructor() {
        // Defualt Constructor
    }

    public static getInstance(): UserOperation {
        if (!this.UserOperation) {
            this.UserOperation = new UserOperation();
        }

        return this.UserOperation;
    }

    public async createUser(userData: IUser): Promise<User> {
        try {
            if (!userData.name || !userData.email || !userData.hashedPassword) {
                throw new Error("Missing required fields");
            }

            const newUser = User.getInstance(
                userData.name,
                userData.email,
                userData.hashedPassword,
                userData.role ? userData.role : undefined
            );

            const CreatenewUser = await PrismaInstance.user.create({
                data: {
                    name: userData.name,
                    email: userData.email,
                    password: userData.hashedPassword,
                    role: userData.role ? userData.role : 'USER'
                }
            });

            if(!CreatenewUser) {
                throw new Error("User creation failed");
            }

            if(CreatenewUser.role === 'ADMIN') {
                return Admin.getInstance(
                    CreatenewUser.name || '',
                    CreatenewUser.email,
                    CreatenewUser.password
                );
            }

            return User.getInstance(
                CreatenewUser.name || '',
                CreatenewUser.email,
                CreatenewUser.password,
                CreatenewUser.role || undefined
            );
        } 
        catch (error) {
            console.error(`Error creating user: ${error}`);
            throw error;
        }
    }

    public async getUser(id: number): Promise<User | undefined> {
        try {
            if(!id) {
                throw new Error("User ID is required");
            }

            return await PrismaInstance.user.findUnique({
                where: { id: id }
            })
            .then(user => {
                if (!user) {
                    return undefined;
                }
                else if (user.role === 'ADMIN') {
                    return Admin.getInstance(
                        user.name || '',
                        user.email,
                        user.password
                    );
                }
                else {
                    return User.getInstance(
                        user.name || '',
                        user.email,
                        user.password,
                        user.role
                    );
                }
            })
        }
        catch (error) {
            console.error(`Error fetching user: ${error}`);
        }
    }
    
    public async updateUser(id: number, updates: Partial<IUpdate>): Promise<User> {
        try {
            if(!id) {
                throw new Error("User ID is required");
            }

            return await PrismaInstance.user.update({
                where: { id: id },
                data: updates
            })
            .then(user => {
                if (!user) {
                    throw new Error("User not found");
                }
                if (user.role === 'ADMIN') {
                    return Admin.getInstance(
                        user.name || '',
                        user.email,
                        user.password
                    );
                }

                return User.getInstance(
                    user.name || '',
                    user.email,
                    user.password,
                    user.role
                );
            });    
        } 
        catch (error) {
            console.error(`Error updating user: ${error}`);
            throw error;
        }
    }

    public async deleteUser(id: number): Promise<boolean> {
        try {
            if(!id) {
                throw new Error("User ID is required");
            }

            try {
                await PrismaInstance.user.delete({
                    where: { id: id }
                });
                return true;
            } catch {
                return false;
            }    
        } 
        catch (error) {
            console.error(`Error deleting user: ${error}`);
            throw error;
        }
    }

    public async listUsers(): Promise<User[]> {
        throw new Error("Method not implemented.");
    }
}

export { IUpdate, User, Admin, UserOperation };

