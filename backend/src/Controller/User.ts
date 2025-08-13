import bcrypt from 'bcrypt';
import { Request, Response } from 'express';
import PrismaInstance from '../Config/PrismaInstance';
import { UserOperation, IUpdate } from '../Module/User';
import GetPaginatedResult from '../Config/GetPaginatedResult';

export const createUser = async (req: Request, res: Response) => {
    try {
        if(!req.body.name || !req.body.email || !req.body.password) {
            res.status(400).json({ status: false, message: 'Missing required fields' });
            return null;
        }

        // Check if user already exists
        const existingUser = await PrismaInstance.user.findUnique({
            where: { email: req.body.email },
        });

        if(existingUser) {
            res.status(400).json({ status: false, message: 'User already exists' });
            return null;
        }

        // HashPassword
        const hashedPassword = await bcrypt.hash(req.body.password, 10);
        console.log(hashedPassword);
        if(!hashedPassword) {
            res.status(500).json({ status: false, message: 'Password hashing failed' });
            return null;
        }

        // OTP Verification...
        if(!req.body.otp) {
            return res.json({ status: false, message: 'Otp is required.' })
        }

        const response = await PrismaInstance.authOtp.findFirst({
            where: {
                eamil: req.body.email,
            }
        });

        if(!response) {
            return res.json({ status: false, message: 'Invaild Response.' })
        }

        if(response.otp !== parseInt(req.body.otp)) {
            return res.json({ status: false, message: 'OTP is not valid.' })
        }

        // Create New User
        const user = await UserOperation.getInstance().createUser({
            name: req.body.name,
            email: req.body.email,
            hashedPassword: hashedPassword,
            role: req.body.role ? req.body.role : 'USER'
        });

        if(!user) {
            res.status(400).json({ status: false, message: 'User creation failed' });
            return null;
        }

        // Remove the OTP
        const removeOtp = await PrismaInstance.authOtp.delete({
            where: {
                eamil: req.body.email
            }
        });
        
        if(!removeOtp) {
            return res.json({ status: false, message: 'Unable to delete OTP.' })
        }

       return res.json({ status: true, message: 'User created successfully', User: user });
    }
    catch (error) {
        console.error('Error creating user:', error);
        throw error;
    }
};

export const getUserById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const user = await UserOperation.getInstance().getUser(Number(id));

        if(!user) {
            res.status(404).json({ message: 'User not found' });
            return null;
        }

        return res.json({ status: true, message: 'User fetched successfully', User: user });
    } 
    catch (error) {
        console.error('Error fetching user:', error);
        throw error;
    }
};

export const updateUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const updateData: Partial<IUpdate> = { }

        if(!req.body) {
            res.status(400).json({ status: false, message: 'Missing required fields' });
            return null;
        }

        if(req.body.name) updateData.name = req.body.name;
        if(req.body.role) updateData.role = req.body.role;
        if(req.body.email) updateData.email = req.body.email;

        // HashPassword
        let hashedPassword: any;
        if(req.body.password) {
            hashedPassword = await bcrypt.hash(req.body.password, 10);
            if(!hashedPassword) {
                res.status(500).json({ status: false, message: 'Password hashing failed' });
                return null;
            }  
            
            updateData.password = hashedPassword;
        }

        // Update User
        const user = await UserOperation.getInstance().updateUser(Number(id), updateData);
        if(!user) {
            res.json({ status: false, message: 'User not found or update failed' });
        }

        return res.json({ status: true, message: 'User updated successfully', User: user });
    }
    catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
};

export const deleteUser = async (req: Request, res: Response) => {
    try {
        const { id } = req.params;
        const respones = await UserOperation.getInstance().deleteUser(Number(id));
        
        if(!respones) {
            res.status(404).json({ status: false, message: 'User not found or deletion failed' });
            return null;
        }

        res.json({ status: true, message: 'User deleted successfully' });
    } 
    catch (error) {
        console.error('Error deleting user:', error);
        throw error;
    }
};

export const getAllSortedUsers = async (req: Request, res: Response) => {
    try {
        // Get pagination params from query
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        
        // Get results
        const result = await GetPaginatedResult(
          PrismaInstance.user,
          page,
          limit,
          {},
        );
    
        // Generate pagination links
        const baseUrl = `${req.protocol}://${req.get('host')}${req.baseUrl}${req.path}`;
        const queryParams = new URLSearchParams({
          ...req.query,
          page: '',
          limit: limit.toString()
        });
        
        const links = {
          first: `${baseUrl}?${queryParams.toString().replace('page=&', 'page=1&')}`,
          last: `${baseUrl}?${queryParams.toString().replace('page=&', `page=${result.pagination.totalPages}&`)}`,
          prev: result.pagination.hasPreviousPage ? `${baseUrl}?${queryParams.toString().replace('page=&', `page=${page - 1}&`)}` : null,
          next: result.pagination.hasNextPage ? `${baseUrl}?${queryParams.toString().replace('page=&', `page=${page + 1}&`)}` : null,
          current: `${baseUrl}?${queryParams.toString().replace('page=&', `page=${page}&`)}`
        };
    
        res.json({
          success: true,
          data: result.data.length > 0 ? result.data : 'No users found',
          meta: {
            pagination: result.pagination,
            links
          }
        });
    } 
    catch (error) {
      console.error(error);
      res.status(500).json({
        success: false,
        error: 'Internal server error'
      });
    }
}

export const getAllUser = async (req: Request, res: Response) => {
    try {
        const user = await PrismaInstance.user.findMany();
        if(!user) {
            res.status(404).json({ status: false, message: 'No users found' });
            return null;
        }

        return res.json({ status: true, message: 'Users fetched successfully', user: user });
    } 
    catch (error) {
        console.error('Error fetching users:', error);
        throw error;
    }
}
