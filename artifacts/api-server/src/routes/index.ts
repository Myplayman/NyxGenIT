import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import seoRouter from "./seo";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(seoRouter);

export default router;
