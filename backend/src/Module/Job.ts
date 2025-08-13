import PrismaInstance from "../Config/PrismaInstance";
import axios, { AxiosResponse, AxiosError } from "axios";

class Scraper {
    private static ScraperInstance: Scraper;

    public static getInstacne() {
        if(!this.ScraperInstance) {
            this.ScraperInstance = new Scraper();
        }

        return this.ScraperInstance;
    }

    public static async getLinkedInJob(field: string, api_key: string, page: number) {
        try {
            const response = await axios.get(
                `https://api.scrapingdog.com/linkedinjobs/?page=${page? page : 1}&field=${field}&api_key=${api_key}`
            );
    
            if (response.status === 200) {
                const jobs = response.data;
                
                // Process jobs in transaction for better performance and atomicity
                await PrismaInstance.$transaction(async (prisma) => {
                    for (const jobData of jobs) {
                        try {
                            await prisma.job.upsert({
                                where: {
                                    externalId: jobData.job_id // Using externalId as unique identifier
                                },
                                update: {
                                    // Update fields that might change
                                    position: jobData.job_position,
                                    location: jobData.job_location,
                                    postedDate: new Date(jobData.job_posting_date),
                                    updatedAt: new Date()
                                },
                                create: {
                                    position: jobData.job_position,
                                    link: jobData.job_link,
                                    externalId: jobData.job_id,
                                    company: jobData.company_name,
                                    location: jobData.job_location,
                                    postedDate: new Date(jobData.job_posting_date),
                                    logoUrl: jobData.company_logo_url
                                }
                            });
                        } 
                        catch (jobError) {
                            console.error(`Error processing job ${jobData.job_id}:`, jobError);
                        }
                    }
                });
            }
        } 
        catch (err) {
            console.error(`Error in getLinkedInJob:`, err);
            throw err; // Re-throw to allow caller to handle
        }

        let pageIncrement = page + 1;
        if(pageIncrement >= 25) {
            return;
        }

        this.getLinkedInJob(field, api_key, pageIncrement);
    }
}

export default Scraper;
