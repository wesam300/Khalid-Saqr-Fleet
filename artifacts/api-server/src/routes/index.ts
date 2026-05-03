import { Router, type IRouter } from "express";
import healthRouter from "./health";
import carsRouter from "./cars";
import bookingsRouter from "./bookings";
import testimonialsRouter from "./testimonials";
import contentRouter from "./content";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use(carsRouter);
router.use(bookingsRouter);
router.use(testimonialsRouter);
router.use(contentRouter);
router.use(statsRouter);

export default router;
