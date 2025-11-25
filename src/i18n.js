// src/i18n.js   ← Faqat shu faylni to‘liq almashtiring yoki yarating!

import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  uz: {
    translation: {
      // Navbar
      home: "Bosh sahifa",
      books: "Kitoblar",
      about: "Biz haqimizda",
      profile: "Profil",
      my_books: "Mening kitoblarim",
      admin_panel: "Admin Panel",
      login: "Kirish",
      register: "Ro‘yxatdan o‘tish",
      logout: "Chiqish",
      search_placeholder: "Kitob nomi yoki muallif...",
      logout_success: "Akkauntdan muvaffaqiyatli chiqildi",

      // Auth (Login & Register)
      welcome_back: "Hisobingizga xush kelibsiz",
      login_or_email: "Login yoki Email",
      password: "Parol",
      forgot_password: "Parolni unutdingizmi?",
      no_account: "Hali hisobingiz yo‘qmi?",
      sign_up: "Ro‘yxatdan o‘tish",
      create_account: "Yangi hisob yarating",
      full_name: "Ismingiz",
      username: "Login (foydalanuvchi nomi)",
      email: "Email",
      password_min: "Parol (kamida 6 belgidan)",
      login_success: "Muvaffaqiyatli kirildi!",
      login_error: "Login yoki parol noto‘g‘ri!",
      register_success: "Muvaffaqiyatli ro‘yxatdan o‘tdingiz!",
      error_occurred: "Xatolik yuz berdi. Qayta urining.",

      // Toast xabarlar
      loading: "Yuklanmoqda...",

      // Admin panel
      dashboard: "Boshqaruv paneli",
      total_users: "Jami foydalanuvchilar",
      total_books: "Jami kitoblar",
      today_visits: "Bugun tashriflar",
      users: "Foydalanuvchilar",
      add_user: "Yangi foydalanuvchi",
      edit_user: "Tahrirlash",
      delete_user: "O‘chirish",
      confirm_delete: "Haqiqatan ham o‘chirmoqchimisiz?",
      save: "Saqlash",
      cancel: "Bekor qilish",

      // Umumiy
      yes: "Ha",
      no: "Yo‘q",
      success: "Muvaffaqiyatli!",
      error: "Xatolik!",
      warning: "Diqqat!",
      info: "Ma’lumot",
    }
  },

  ru: {
    translation: {
      home: "Главная",
      books: "Книги",
      about: "О нас",
      profile: "Профиль",
      my_books: "Мои книги",
      admin_panel: "Админ панель",
      login: "Войти",
      register: "Регистрация",
      logout: "Выйти",
      search_placeholder: "Название книги или автор...",
      logout_success: "Успешный выход из аккаунта",

      welcome_back: "Добро пожаловать обратно",
      login_or_email: "Логин или Email",
      password: "Пароль",
      forgot_password: "Забыли пароль?",
      no_account: "Еще нет аккаунта?",
      sign_up: "Зарегистрироваться",
      create_account: "Создать новый аккаунт",
      full_name: "Ваше имя",
      username: "Логин",
      email: "Email",
      password_min: "Пароль (минимум 6 символов)",
      login_success: "Успешный вход!",
      login_error: "Неверный логин или пароль!",
      register_success: "Успешная регистрация!",
      error_occurred: "Произошла ошибка. Попробуйте снова.",

      loading: "Загрузка...",

      dashboard: "Панель управления",
      total_users: "Всего пользователей",
      total_books: "Всего книг",
      today_visits: "Посещений сегодня",
      users: "Пользователи",
      add_user: "Добавить пользователя",
      edit_user: "Редактировать",
      delete_user: "Удалить",
      confirm_delete: "Вы уверены, что хотите удалить?",
      save: "Сохранить",
      cancel: "Отмена",

      yes: "Да",
      no: "Нет",
      success: "Успешно!",
      error: "Ошибка!",
      warning: "Внимание!",
      info: "Информация",
    }
  },

  en: {
    translation: {
      home: "Home",
      books: "Books",
      about: "About Us",
      profile: "Profile",
      my_books: "My Books",
      admin_panel: "Admin Panel",
      login: "Login",
      register: "Register",
      logout: "Logout",
      search_placeholder: "Book title or author...",
      logout_success: "Logged out successfully",

      welcome_back: "Welcome back",
      login_or_email: "Login or Email",
      password: "Password",
      forgot_password: "Forgot password?",
      no_account: "Don't have an account?",
      sign_up: "Sign up",
      create_account: "Create new account",
      full_name: "Your name",
      username: "Username",
      email: "Email",
      password_min: "Password (min 6 characters)",
      login_success: "Login successful!",
      login_error: "Wrong login or password!",
      register_success: "Registration successful!",
      error_occurred: "An error occurred. Try again.",

      loading: "Loading...",

      dashboard: "Dashboard",
      total_users: "Total users",
      total_books: "Total books",
      today_visits: "Visits today",
      users: "Users",
      add_user: "Add user",
      edit_user: "Edit",
      delete_user: "Delete",
      confirm_delete: "Are you sure you want to delete?",
      save: "Save",
      cancel: "Cancel",

      yes: "Yes",
      no: "No",
      success: "Success!",
      error: "Error!",
      warning: "Warning!",
      info: "Info",
    }
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "uz",
    interpolation: { escapeValue: false },
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage'],
      lookupLocalStorage: 'i18nextLng'
    }
  });

export default i18n;