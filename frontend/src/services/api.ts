const BASE_URL = "http://localhost:5000";

export const getUsers = async () => {
  const res = await fetch(`${BASE_URL}/users`);
  return res.json();
};

export const addUser = async (user: Record<string, unknown>) => {
  const res = await fetch(`${BASE_URL}/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user)
  });
  return res.json();
};

export const deleteUser = async (id: number) => {
  await fetch(`${BASE_URL}/users/${id}`, {
    method: "DELETE"
  });
};