const BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8081/api";

const getToken = () => localStorage.getItem("mykolo_token");

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getToken();
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
      ...options.headers,
    },
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || "Request failed");
  return data.data;
}

export const api = {
  auth: {
    register: (body: { name: string; email: string; phone: string; password: string }) =>
      request<{ token: string; name: string; email: string; role: string }>("/auth/register", {
        method: "POST",
        body: JSON.stringify(body),
      }),
    login: (body: { email: string; password: string }) =>
      request<{ token: string; name: string; email: string; role: string }>("/auth/login", {
        method: "POST",
        body: JSON.stringify(body),
      }),
  },
  groups: {
    list: () => request<any[]>("/groups/my-groups"),
    get: (id: string) => request<any>(`/groups/${id}`),
    create: (body: {
      name: string;
      description: string;
      contributionAmount: number;
      contributionFrequency: string;
    }) => request<any>("/groups", { method: "POST", body: JSON.stringify(body) }),
  },
  members: {
    list: (groupId: string) => request<any[]>(`/groups/${groupId}/members`),
    add: (groupId: string, email: string) =>
      request<any>(`/groups/${groupId}/members`, {
        method: "POST",
        body: JSON.stringify({ email }),
      }),
  },
  transactions: {
    byGroup: (groupId: string) => request<any[]>(`/groups/${groupId}/transactions`),
    byMember: (memberId: string) => request<any[]>(`/members/${memberId}/transactions`),
  },
};

// Auth helpers
export const auth = {
  save: (token: string, user: { name: string; email: string }) => {
    localStorage.setItem("mykolo_token", token);
    localStorage.setItem("mykolo_user", JSON.stringify(user));
  },
  clear: () => {
    localStorage.removeItem("mykolo_token");
    localStorage.removeItem("mykolo_user");
  },
  getUser: () => {
    const u = localStorage.getItem("mykolo_user");
    return u ? JSON.parse(u) : null;
  },
  isLoggedIn: () => !!localStorage.getItem("mykolo_token"),
};
