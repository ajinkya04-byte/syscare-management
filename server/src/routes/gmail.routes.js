import { Router } from "express";

import {
  initiateGmailAuth,
  handleGmailCallback,
  getGmailStatus,
} from "../controllers/gmail.controller.js";

const router = Router();

router.get("/auth", initiateGmailAuth);
router.get("/oauth/callback", handleGmailCallback);
router.get("/status", getGmailStatus);

export default router;