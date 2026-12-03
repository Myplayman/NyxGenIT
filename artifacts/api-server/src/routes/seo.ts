import { Router, type IRouter } from "express";
import { handleAudit } from "../lib/seoAudit";

const router: IRouter = Router();

// POST /api/seo-audit  { url: "example.com" }
router.post("/seo-audit", async (req, res) => {
  const { status, json } = await handleAudit(req.ip ?? "unknown", req.body);
  res.status(status).json(json);
});

export default router;
