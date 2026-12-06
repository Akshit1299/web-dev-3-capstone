const BASE_URL = "/api";
const getToken = () => localStorage.getItem("token");
function setToken(token) {
  if (token) localStorage.setItem("token", token);
  else localStorage.removeItem("token");
}
async function request(path, method = "GET", body) {
  const headers = {};
  if (body) headers["Content-Type"] = "application/json";
  if (getToken()) headers.Authorization = `Bearer ${getToken()}`;
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, { method, headers, body: body && JSON.stringify(body) });
  } catch {
    throw new Error("Cannot reach the server. Check that the backend is running");
  }
  const data = await response.json().catch(() => ({}));
  if (!response.ok) {
    if (response.status === 401 && getToken() && path !== "/auth/login") {
      window.dispatchEvent(new Event("session-expired"));
    }
    throw new Error(data.message || "Request failed");
  }
  return data;
}
const api = {
  get: (path) => request(path),
  post: (path, body = {}) => request(path, "POST", body),
  put: (path, body = {}) => request(path, "PUT", body),
  patch: (path, body = {}) => request(path, "PATCH", body),
  delete: (path) => request(path, "DELETE")
};
function toQuery(params) {
  const query = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== "" && value !== void 0 && value !== null) query.set(key, value);
  });
  const text = query.toString();
  return text ? `?${text}` : "";
}
export {
  api,
  getToken,
  setToken,
  toQuery
};
