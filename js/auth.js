import { supabase } from './supabase.js';

const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const message = document.getElementById('authMessage');

    message.textContent = 'جارٍ تسجيل الدخول...';

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      message.textContent = 'تعذر تسجيل الدخول: ' + error.message;
      return;
    }

    message.textContent = 'تم تسجيل الدخول بنجاح!';

    window.location.href = 'student.html';
  });
}
