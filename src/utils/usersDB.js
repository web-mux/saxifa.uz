// src/utils/usersDB.js

const KEY = "saxifa_users";

export function getUsers() {
  try {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveUsers(users) {
  localStorage.setItem(KEY, JSON.stringify(users));
}

export function findUserByEmail(email) {
  if (!email) return null;
  const lower = email.trim().toLowerCase();
  const users = getUsers();
  return users.find(u => u.email?.toLowerCase() === lower);
}

export function findUserByLogin(login) {
  if (!login) return null;
  const lower = login.trim().toLowerCase();
  const users = getUsers();
  return users.find(u => u.login?.toLowerCase() === lower);
}

export function addUser(newUser) {
  const users = getUsers();

  const normalized = {
    ...newUser,
    login: newUser.login.trim().toLowerCase(),
    email: newUser.email ? newUser.email.trim().toLowerCase() : "",
    registeredAt: new Date().toISOString()
  };

  if (findUserByLogin(normalized.login)) return false;
  if (normalized.email && findUserByEmail(normalized.email)) return false;

  users.push(normalized);
  saveUsers(users);
  return true;
}
// src/utils/usersDB.js  ← fayl oxiriga qo‘shing (agar hali yo‘q bo‘lsa)

const defaultUsers = [
  {
    id: 1,
    name: "Super Admin",
    login: "admin",
    email: "admin@openbook.uz",
    password: "123456",
    role: "admin",
    avatar: "https://i.pravatar.cc/150?u=admin"
  },
  {
    id: 2,
    name: "Oddiy Foydalanuvchi",
    login: "user",
    email: "user@example.com",
    password: "123456",
    role: "user"
  }
];

// Birinchi marta ishlatilganda default userlar qo‘shiladi
if (!localStorage.getItem('saxifa_users')) {
  localStorage.setItem('saxifa_users', JSON.stringify(defaultUsers));
}