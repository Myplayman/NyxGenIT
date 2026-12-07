import { Router, type IRouter, type Response } from "express";
import { handleBlog } from "../lib/blogPosts";

const router: IRouter = Router();

const send = (res: Response, { status, json }: { status: number; json: unknown }) => {
  // Cached at the CDN for 5 minutes; a slow or down CMS keeps serving the last copy for a day.
  if (status === 200) res.set("Cache-Control", "public, max-age=60, s-maxage=300, stale-while-revalidate=86400");
  res.status(status).json(json);
};

router.get("/blog", async (_req, res) => send(res, await handleBlog()));
router.get("/blog/:slug", async (req, res) => send(res, await handleBlog(req.params.slug)));

export default router;
