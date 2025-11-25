// src/utils/storage.js   ← BU FAYLNI TO‘LIQ SHU BILAN ALMASHTIRING!!!

const KEY = "users";

export function getUsers() {
  try {
    const data = localStorage.getItem(KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error("localStorage o‘qishda xato:", e);
    return [];
  }
}

// Foydalanuvchini qo‘shish (REGISTER uchun)
export function saveUser(newUser) {
  const users = getUsers();

  // Emailni har doim kichik harfda saqlaymiz
  const normalizedUser = {
    ...newUser,
    email: newUser.email.trim().toLowerCase(),
    createdAt: new Date().toISOString()
  };

  // Agar email allaqachon bo‘lsa, qo‘shmaymiz
  if (isEmailTaken(normalizedUser.email)) {
    return false; // muvaffaqiyatsiz
  }

  users.push(normalizedUser);
  localStorage.setItem(KEY, JSON.stringify(users));
  return true; // muvaffaqiyatli
}

// Email bor-yo‘qligini tekshirish
export function isEmailTaken(email) {
  if (!email) return false;
  const lower = email.trim().toLowerCase();
  const users = getUsers();
  return users.some(u => u.email?.toLowerCase() === lower);
}

// Email bo‘yicha topish (ForgotPassword uchun)
export function findUserByEmail(email) {
  if (!email) return null;
  const lower = email.trim().toLowerCase();
  const users = getUsers();
  return users.find(u => u.email?.toLowerCase() === lower) || null;
}

// Login uchun
export function loginUser(email, password) {
  const user = findUserByEmail(email);
  if (user && user.password === password) {
    return user;
  }
  return null;
}