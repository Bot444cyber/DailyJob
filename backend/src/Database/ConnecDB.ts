import PrismaInstance from "../Config/PrismaInstance";

async function ConnecDB() {
    try {
      await PrismaInstance.$connect();
    } 
    catch (error) {
      console.error('Connection error:', error);
    }
}

export default ConnecDB;
