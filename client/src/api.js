const BASE = "/api";

async function request(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("token");
  const res = await fetch(BASE + path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });
  let data;
  try {
    data = await res.json();
  } catch {
    throw new Error("Server returned an invalid response");
  }
  if (!res.ok) throw new Error(data.message || "Something went wrong");
  return data;
}

export const api = {
  register: (body) => request("/auth/register", { method: "POST", body }),
  login: (body) => request("/auth/login", { method: "POST", body }),
  me: () => request("/auth/me"),
  recipes: (params = {}) => {
    const qs = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
    return request(`/recipes${qs ? `?${qs}` : ""}`);
  },
  recipe: (id) => request(`/recipes/${id}`),
  createRecipe: (body) => request("/recipes", { method: "POST", body }),
  updateRecipe: (id, body) => request(`/recipes/${id}`, { method: "PUT", body }),
  deleteRecipe: (id) => request(`/recipes/${id}`, { method: "DELETE" }),
  like: (id) => request(`/recipes/${id}/like`, { method: "POST" }),
  comment: (id, text) => request(`/recipes/${id}/comments`, { method: "POST", body: { text } }),
};

export const CATEGORIES = ["Breakfast", "Lunch", "Dinner", "Dessert", "Snack", "Drinks", "Vegan"];
export const CATEGORY_EMOJI = {
  All: "✨",
  Breakfast: "🥞",
  Lunch: "🥗",
  Dinner: "🍝",
  Dessert: "🍰",
  Snack: "🍿",
  Drinks: "🍹",
  Vegan: "🥑",
};
