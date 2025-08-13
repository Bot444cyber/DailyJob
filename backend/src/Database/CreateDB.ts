import PrismaInstance from "../Config/PrismaInstance";

async function CreateDB(dbName: string) {  
    try {
        await PrismaInstance.$executeRawUnsafe(
            `SELECT 'CREATE DATABASE "${dbName}"' WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = '${dbName}')`
          );
        console.log(`Database "${dbName}" created successfully.`);
    } 
    catch (error) {
        console.error(`Error creating database "${dbName}":`, error);    
    }
}

export default CreateDB;
