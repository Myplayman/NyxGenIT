import { Router, type IRouter } from "express";
import healthRouter from "./health";
import contactRouter from "./contact";
import seoRouter from "./seo";
import blogRouter from "./blog";
import caseStudiesRouter from "./caseStudies";

const router: IRouter = Router();

router.use(healthRouter);
router.use(contactRouter);
router.use(seoRouter);
router.use(blogRouter);
router.use(caseStudiesRouter);

export default router;
