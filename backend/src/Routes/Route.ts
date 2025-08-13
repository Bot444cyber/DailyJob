import express from "express";
import * as Job from '../Controller/Job';
import * as Auth from "../Controller/Auth";
import * as User from "../Controller/User";
import VerifyJWT from "../Middleware/VerifyJWT";


const router = express.Router();

// Auth Route
router.post('/auth/login', Auth.login);
router.post('/auth/otp', Auth.VerifyEmailByOTP);

// User Route's
router.get('/users/getall', User.getAllSortedUsers);
router.get('/users/getbyid/:id', User.getUserById);
router.patch('/users/update/:id', User.updateUser);
router.delete('/users/delete/:id', User.deleteUser);
router.post('/users/create', User.createUser);

// Job Route's
router.get('/jobs/getall', Job.getJobs);
router.get('/jobs/sorted', Job.getAllSortedJobs);

export default router;
