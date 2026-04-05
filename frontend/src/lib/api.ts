import axios from "axios";
import type { AuditData, InstagramPost } from "../types";

// En dev → proxy Vite vers localhost:3001
// En production → URL du backend Render (VITE_API_URL dans .env.production)
const BASE = import.meta.env.VITE_API_URL
  ? `${import.meta.env.VITE_API_URL}/api`
  : "/api";

const api = axios.create({
  baseURL: BASE,
  timeout: 60000,
});

export async function runAudit(
  businessName: string,
  businessType: string,
  address?: string
): Promise<AuditData> {
  const { data } = await api.post("/audit", { businessName, businessType, address });
  if (!data.success) throw new Error(data.error);
  return data.data as AuditData;
}

export async function generateContent(
  businessName: string,
  businessType: string
): Promise<InstagramPost[]> {
  const { data } = await api.post("/content/generate", { businessName, businessType });
  if (!data.success) throw new Error(data.error);
  return data.data as InstagramPost[];
}
