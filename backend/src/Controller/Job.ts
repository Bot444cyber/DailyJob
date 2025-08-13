import Scraper from "../Module/Job";
import { Request, Response } from "express";
import PrismaInstance from "../Config/PrismaInstance";
import GetPaginatedResult from "../Config/GetPaginatedResult";

export const getJobs = async (req: Request, res: Response) => {
    try {
        const result = await PrismaInstance.job.findMany();
        if(!result) {
            return res.json({ status: true, message: 'No Jobs Founded.' })
        }
        
        return res.json({ status: true, message: 'Job Fetch Successfully.', jobs: result })
    } 
    catch (error) {
        console.log('Error :-', error);
        return res.json({ status: false, message: 'Server Issue.' })
    }
}

export const getAllSortedJobs = async (req: Request, res: Response) => {
    try {
        // Get pagination params from query
        const page = parseInt(req.query.page as string) || 1;
        const limit = parseInt(req.query.limit as string) || 10;
        
        // Get results
        const result = await GetPaginatedResult(
          PrismaInstance.job,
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
          data: result.data.length > 0 ? result.data : 'No Job found',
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