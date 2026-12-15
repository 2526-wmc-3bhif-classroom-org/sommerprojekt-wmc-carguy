import express from "express";
import { requireAdmin } from "../auth-middleware";
import { ModerationRepository } from "./moderation-repository";
import { aiConfig } from "../config";

const moderationRepository = new ModerationRepository();
export const moderationRouter = express.Router();

moderationRouter.get("/admin/moderation/logs", requireAdmin, (req, res) => {
    try {
        const logs = moderationRepository.getLogs();
        res.json(logs);
    } catch (e: any) {
        res.status(500).send(e.message);
    }
});

moderationRouter.get("/admin/moderation/stats", requireAdmin, (req, res) => {
    try {
        const stats = moderationRepository.getStats();
        res.json(stats);
    } catch (e: any) {
        res.status(500).send(e.message);
    }
});

moderationRouter.post("/admin/moderation/clear", requireAdmin, (req, res) => {
    try {
        moderationRepository.clearLogs();
        res.json({ message: "Logs cleared successfully" });
    } catch (e: any) {
        res.status(500).send(e.message);
    }
});

moderationRouter.get("/admin/moderation/settings", requireAdmin, (req, res) => {
    res.json({
        provider: aiConfig.provider,
        model: aiConfig.model,
        apiUrl: aiConfig.apiUrl,
        hasApiKey: !!aiConfig.apiKey,
    });
});

moderationRouter.post("/admin/moderation/settings", requireAdmin, (req: any, res) => {
    try {
        const { provider, model, apiKey, apiUrl } = req.body;
        const { DB } = require("../database");
        const { encrypt } = require("../utils/crypto");
        const db = DB.getInstance();

        const upsertStmt = db.prepare(`
            INSERT INTO SystemSetting (SettingKey, SettingValue)
            VALUES (?, ?)
            ON CONFLICT(SettingKey) DO UPDATE SET SettingValue = excluded.SettingValue
        `);

        if (provider !== undefined) {
            const cleanProvider = String(provider).toLowerCase();
            aiConfig.provider = cleanProvider;
            upsertStmt.run("ai_provider", cleanProvider);
        }
        if (model !== undefined) {
            const cleanModel = String(model);
            aiConfig.model = cleanModel;
            upsertStmt.run("ai_model", cleanModel);
        }
        if (apiUrl !== undefined) {
            const cleanUrl = String(apiUrl);
            aiConfig.apiUrl = cleanUrl;
            upsertStmt.run("ai_api_url", cleanUrl);
        }
        if (apiKey !== undefined) {
            const cleanKey = String(apiKey);
            aiConfig.apiKey = cleanKey;
            const encryptedKey = encrypt(cleanKey);
            upsertStmt.run("ai_api_key", encryptedKey);
        }

        res.json({
            message: "Settings updated",
            provider: aiConfig.provider,
            model: aiConfig.model,
            hasApiKey: !!aiConfig.apiKey,
        });
    } catch (e: any) {
        res.status(500).send(e.message);
    }
});
