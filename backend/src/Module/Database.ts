import dotenv from 'dotenv';
import CreateDB from '../Database/CreateDB';
import ConnecDB from '../Database/ConnecDB';
import DisconnectDB from '../Database/DisconnectDB';

// Load environment variables from .env file
dotenv.config();

class Database {
    private static instance = new Database();

    private constructor() { 
        // DEFAULT CONSTRUCTOR
    }

    public static getInstance(): Database {
        if (!Database.instance) {
            Database.instance = new Database();
        }

        return Database.instance;
    }

    public async create(): Promise<void> {
        try {
            if (!process.env.DB_NAME) {
                throw new Error('Environment variable DB_NAME is not defined');
            }

            await CreateDB(process.env.DB_NAME);
        } 
        catch (error) {
            console.error('Error creating the database:', error);
        }
    }

    public async connect(): Promise<void> {
        try {
            await ConnecDB();
        } 
        catch (error) {
            console.error('Error connecting to the database:', error);
        }
    }

    public async disconnect(): Promise<void> {
        try {
            await DisconnectDB();
        } 
        catch (error) {
            console.error('Error disconnecting from the database:', error);
        }
    }
}

export default Database;

