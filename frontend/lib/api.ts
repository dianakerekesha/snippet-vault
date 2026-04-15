import { SnippetsResponse, Snippet } from "../types/snippet";

const API_URL = "http://127.0.0.1:3000";

export const api = {
  async getSnippets(params?: {
    q?: string;
    page?: number;
  }): Promise<SnippetsResponse> {
    const query = new URLSearchParams();
    if (params?.q) query.append("q", params.q);
    if (params?.page) query.append("page", params.page.toString());

    const response = await fetch(`${API_URL}/snippets?${query.toString()}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Failed to fetch");
    return response.json();
  },

  async getSnippet(id: string): Promise<Snippet> {
    const response = await fetch(`${API_URL}/snippets/${id}`, {
      cache: "no-store",
    });
    if (!response.ok) throw new Error("Failed to fetch snippet");
    return response.json();
  },

  async deleteSnippet(id: string): Promise<void> {
    const response = await fetch(`${API_URL}/snippets/${id}`, {
      method: "DELETE",
    });
    if (!response.ok) throw new Error("Failed to delete");
  },

  async updateSnippet(id: string, data: Partial<Snippet>): Promise<Snippet> {
    const response = await fetch(`${API_URL}/snippets/${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.json();
  },
};
