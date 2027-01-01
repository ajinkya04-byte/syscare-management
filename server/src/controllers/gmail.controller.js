import crypto from "node:crypto";
import { oauth2Client, GOOGLE_SCOPES } from "../config/googleOAuth.js";

const pendingStates = new Map();

export const initiateGmailAuth = (req, res) => {
  const state = crypto.randomBytes(32).toString("hex");

  pendingStates.set(state, Date.now());

  const authUrl = oauth2Client.generateAuthUrl({
    access_type: "offline",
    prompt: "consent",
    scope: GOOGLE_SCOPES,
    state,
  });

  res.redirect(authUrl);
};

export const handleGmailCallback = async (req, res) => {
  try {
    const { code, state, error } = req.query;

    if (error) {
      return res.status(400).send("Google authorization was denied.");
    }

    const createdAt = pendingStates.get(state);
    pendingStates.delete(state);

    if (!createdAt || Date.now() - createdAt > 10 * 60 * 1000) {
      return res.status(403).send("Invalid or expired OAuth state.");
    }

    if (!code) {
      return res.status(400).send("Authorization code is missing.");
    }

    const { tokens } = await oauth2Client.getToken(code);

    oauth2Client.setCredentials(tokens);

    console.log("Gmail OAuth successful.");
    console.log("Access token received:", Boolean(tokens.access_token));
    console.log("Refresh token received:", Boolean(tokens.refresh_token));

    // Temporary development test.
    // Persistent encrypted token storage will be implemented next.

    res.status(200).send(
      "SysCare Gmail authorization successful! You can close this page."
    );
  } catch (error) {
    console.error("Gmail OAuth error:", error.message);
    res.status(500).send("Gmail authorization failed.");
  }
};

export const getGmailStatus = (req, res) => {
  res.json({
    success: true,
    message: "Gmail OAuth endpoints are available.",
  });
};