export const STORAGE_KEYS = {
  adminKey: "eyai_admin_key",
  apiBase: "eyai_api_base",
};

export const DEFAULT_API_BASE = import.meta.env.VITE_API_BASE_URL || "http://localhost:5000";

export function readAdminSession() {
  return {
    key: localStorage.getItem(STORAGE_KEYS.adminKey) || "",
    apiBase: localStorage.getItem(STORAGE_KEYS.apiBase) || DEFAULT_API_BASE,
  };
}

export function saveAdminSession({ key, apiBase }) {
  localStorage.setItem(STORAGE_KEYS.adminKey, key);
  localStorage.setItem(STORAGE_KEYS.apiBase, apiBase);
}

export function clearAdminSession() {
  localStorage.removeItem(STORAGE_KEYS.adminKey);
}

function normaliseBaseUrl(apiBase) {
  return apiBase.replace(/\/$/, "");
}

async function readJson(response, fallbackMessage) {
  let data = {};

  try {
    data = await response.json();
  } catch {
    // Keep the fallback message when the server does not return JSON.
  }

  if (!response.ok || !data.ok) {
    throw new Error(data.message || fallbackMessage);
  }

  return data;
}

export async function loginAdmin({ apiBase, adminKey }) {
  const base = normaliseBaseUrl(apiBase);
  const response = await fetch(`${base}/api/admin/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ adminKey: adminKey.trim() }),
  });

  await readJson(response, "Login failed.");
  saveAdminSession({ key: adminKey.trim(), apiBase: base });

  return { apiBase: base };
}

export async function getRegistrations({ apiBase, adminKey }) {
  const base = normaliseBaseUrl(apiBase);
  const response = await fetch(`${base}/api/admin/registrations`, {
    headers: { "x-admin-key": adminKey },
  });

  const data = await readJson(response, "Failed to load registrations.");
  return { rows: data.data || [], count: data.count || 0 };
}
