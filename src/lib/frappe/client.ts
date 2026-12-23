/**
 * Typed Frappe REST API client supporting both Mock Prototype mode and Live Frappe/ERPNext backend.
 * In live mode, all calls are routed through `/api/frappe/[...path]` to avoid CORS issues and
 * keep session cookies & API Key/Secret credentials server-side.
 */

export interface FrappeListOptions {
  fields?: string[];
  filters?: Record<string, unknown> | unknown[][];
  orderBy?: string;
  limitStart?: number;
  limitPageLength?: number;
}

export interface FrappeResponse<T> {
  data: T;
  message?: string;
}

async function request<T>(path: string, init?: RequestInit): Promise<T> {
  const res = await fetch(`/api/frappe/${path.replace(/^\/+/, "")}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      ...(init?.headers ?? {}),
    },
    credentials: "include",
  });

  if (!res.ok) {
    const text = await res.text().catch(() => "Request failed");
    throw new Error(`Frappe API error (${res.status}): ${text}`);
  }

  return res.json() as Promise<T>;
}

export const frappeClient = {
  async getList<T>(doctype: string, options: FrappeListOptions = {}): Promise<T[]> {
    const params = new URLSearchParams();
    if (options.fields) params.set("fields", JSON.stringify(options.fields));
    if (options.filters) params.set("filters", JSON.stringify(options.filters));
    if (options.orderBy) params.set("order_by", options.orderBy);
    if (options.limitStart !== undefined) params.set("limit_start", String(options.limitStart));
    if (options.limitPageLength !== undefined) {
      params.set("limit_page_length", String(options.limitPageLength));
    }
    const qs = params.toString();
    const res = await request<FrappeResponse<T[]>>(
      `api/resource/${encodeURIComponent(doctype)}${qs ? `?${qs}` : ""}`
    );
    return res.data;
  },

  async getDoc<T>(doctype: string, name: string): Promise<T> {
    const res = await request<FrappeResponse<T>>(
      `api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`
    );
    return res.data;
  },

  async createDoc<T>(doctype: string, payload: Record<string, unknown>): Promise<T> {
    const res = await request<FrappeResponse<T>>(
      `api/resource/${encodeURIComponent(doctype)}`,
      { method: "POST", body: JSON.stringify(payload) }
    );
    return res.data;
  },

  async updateDoc<T>(
    doctype: string,
    name: string,
    payload: Record<string, unknown>
  ): Promise<T> {
    const res = await request<FrappeResponse<T>>(
      `api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`,
      { method: "PUT", body: JSON.stringify(payload) }
    );
    return res.data;
  },

  async deleteDoc(doctype: string, name: string): Promise<void> {
    await request(
      `api/resource/${encodeURIComponent(doctype)}/${encodeURIComponent(name)}`,
      { method: "DELETE" }
    );
  },

  async submitDoc<T>(doc: Record<string, unknown>): Promise<T> {
    const res = await request<{ message: T }>("api/method/frappe.client.submit", {
      method: "POST",
      body: JSON.stringify({ doc }),
    });
    return res.message;
  },

  async cancelDoc<T>(doctype: string, name: string): Promise<T> {
    const res = await request<{ message: T }>("api/method/frappe.client.cancel", {
      method: "POST",
      body: JSON.stringify({ doctype, name }),
    });
    return res.message;
  },

  async callMethod<T>(
    method: string,
    args?: Record<string, unknown>,
    httpMethod: "GET" | "POST" = "POST"
  ): Promise<T> {
    const path = `api/method/${method}`;
    if (httpMethod === "GET" && args) {
      const params = new URLSearchParams();
      Object.entries(args).forEach(([k, v]) => params.set(k, String(v)));
      const res = await request<{ message: T }>(`${path}?${params.toString()}`);
      return res.message;
    }
    const res = await request<{ message: T }>(path, {
      method: httpMethod,
      body: args ? JSON.stringify(args) : undefined,
    });
    return res.message;
  },
};
