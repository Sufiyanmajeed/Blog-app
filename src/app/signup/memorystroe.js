let currentUser = null;

export function setUser(user) {
  if (typeof window !== "undefined") {
    localStorage.setItem("currentUser", JSON.stringify(user));
  }
  currentUser = user;
}

export function getUser() {
  if (typeof window === "undefined") return null;
  const data = localStorage.getItem("currentUser");
  return data ? JSON.parse(data) : null;
}
export function logoutUser() {
  localStorage.removeItem("currentUser");
}
