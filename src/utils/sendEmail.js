import emailjs from '@emailjs/browser';

export const sendRecoveryEmail = async (user) => {
  try {
    await emailjs.send(
      import.meta.env.VITE_EMAILJS_SERVICE_ID,
      import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
      {
        to_email: user.email,
        user_name: user.name || user.login,
        login: user.login,
        password: user.password,
        login_url: window.location.origin + '/login'
      },
      import.meta.env.VITE_EMAILJS_PUBLIC_KEY
    );
    return true;
  } catch (error) {
    console.error('Email yuborishda xato:', error);
    return false;
  }
};