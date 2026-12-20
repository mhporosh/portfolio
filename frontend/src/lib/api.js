// Empty in development: Vite proxies /api to Django. Set VITE_API_URL in production.
export const API_BASE = (import.meta.env.VITE_API_URL || "").replace(/\/+$/, "");

export class ApiError extends Error {
  constructor(message, { status, fields } = {}) {
    super(message);
    this.status = status;
    this.fields = fields || {};
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${API_BASE}${path}`, {
      ...options,
      headers: { Accept: "application/json", "Content-Type": "application/json", ...options.headers },
    });
  } catch {
    throw new ApiError("Could not reach the server. Check your connection and try again.");
  }

  const body = await response.json().catch(() => null);
  if (!response.ok) {
    if (response.status === 429) {
      throw new ApiError("Too many messages from your network. Please try again later.", {
        status: 429,
      });
    }
    const fields = body && typeof body === "object" && !body.detail ? body : {};
    throw new ApiError(body?.detail || "Something went wrong. Please try again.", {
      status: response.status,
      fields,
    });
  }
  return body;
}

export const getPortfolio = (signal) => request("/api/portfolio/", { signal });

export const sendContactMessage = (data) =>
  request("/api/contact/", { method: "POST", body: JSON.stringify(data) });
