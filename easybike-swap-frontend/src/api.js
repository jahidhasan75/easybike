// Set VITE_API_BASE_URL in .env when your backend API is ready.
// Example: VITE_API_BASE_URL=http://localhost:8000/api
const API_BASE = import.meta.env.VITE_API_BASE_URL || "";

export async function apiRequest(path, options = {}) {
  if (!API_BASE) {
    throw new Error("API is not configured. The dashboard is currently using demo data.");
  }
  const response = await fetch(`${API_BASE}${path}`, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options,
  });
  if (!response.ok) throw new Error(`API error: ${response.status}`);
  return response.status === 204 ? null : response.json();
}

// Replace these endpoint paths with the actual routes exposed by your backend.
export const api = {
  dashboard: () => apiRequest("/dashboard"),
  riders: () => apiRequest("/riders"),
  batteries: () => apiRequest("/batteries"),
  stations: () => apiRequest("/swap-stations"),
  slots: () => apiRequest("/slots"),
  swaps: () => apiRequest("/swaps"),
  plans: () => apiRequest("/plans"),
  wallet: () => apiRequest("/wallet-ledger"),
};