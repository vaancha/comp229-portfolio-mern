// client/src/api.js
// One place for every call to the backend. It adds the JWT (if the user is
// signed in) and turns error responses into normal JavaScript errors.
const STORAGE_KEY = "portfolio-auth";

export const loadAuth = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || { token: null, user: null };
  } catch {
    return { token: null, user: null };
  }
};

export const saveAuth = (auth) => {
  if (auth?.token) localStorage.setItem(STORAGE_KEY, JSON.stringify(auth));
  else localStorage.removeItem(STORAGE_KEY);
};

export async function apiFetch(path, { method = "GET", body } = {}) {
  const { token } = loadAuth();
  const response = await fetch(path, {
    method,
    headers: {
      "Content-Type": "application/json",
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: body ? JSON.stringify(body) : undefined,
  });

  let data = null;
  try {
    data = await response.json();
  } catch {
    // response had no JSON body
  }

  if (!response.ok) {
    // Token expired or invalid -> tell the app to sign the user out.
    if (response.status === 401 && token) window.dispatchEvent(new Event("auth-expired"));
    throw new Error(data?.error || `Request failed (${response.status})`);
  }
  return data;
}
