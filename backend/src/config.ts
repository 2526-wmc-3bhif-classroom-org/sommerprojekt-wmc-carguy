export const JWT_SECRET = process.env.SECRET_KEY || "dev-secret-change-me";

// Mutable object so admin can change AI settings at runtime without a server restart
export const aiConfig = {
    provider: process.env.AI_PROVIDER || "local",
    apiKey: process.env.AI_API_KEY || "",
    apiUrl: process.env.AI_API_URL || "",
    model: process.env.AI_MODEL || "",
};

// Legacy named exports kept for backward compatibility
export const AI_PROVIDER = process.env.AI_PROVIDER || "local";
export const AI_API_KEY = process.env.AI_API_KEY || "";
export const AI_API_URL = process.env.AI_API_URL || "";
export const AI_MODEL = process.env.AI_MODEL || "";

export function loadAiConfigFromDb() {
    try {
        const { DB } = require("./database");
        const { decrypt } = require("./utils/crypto");
        const db = DB.getInstance();
        
        const tableCheck = db.prepare("SELECT name FROM sqlite_master WHERE type='table' AND name='SystemSetting'").get();
        if (tableCheck) {
            const rows = db.prepare("SELECT SettingKey, SettingValue FROM SystemSetting").all() as { SettingKey: string; SettingValue: string }[];
            for (const row of rows) {
                if (row.SettingKey === "ai_provider") aiConfig.provider = row.SettingValue;
                if (row.SettingKey === "ai_model") aiConfig.model = row.SettingValue;
                if (row.SettingKey === "ai_api_url") aiConfig.apiUrl = row.SettingValue;
                if (row.SettingKey === "ai_api_key") {
                    try {
                        aiConfig.apiKey = decrypt(row.SettingValue);
                    } catch (decErr) {
                        console.warn("Failed to decrypt API key from database, using as-is", decErr);
                        aiConfig.apiKey = row.SettingValue;
                    }
                }
            }
        }
    } catch (e: any) {
        console.warn("Could not load AI settings from database, using env values. Error:", e.message);
    }
}

