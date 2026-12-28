
import { supabase } from './supabase.js';

const message = document.getElementById('authMessage');

// تسجيل الدخول
const loginForm = document.getElementById('loginForm');

if (loginForm) {
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;

    message.textContent = 'جارٍ تسجيل الدخول...';

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password
    });

    if (error) {
      message.textContent = 'تعذر تسجيل الدخول: ' + error.message;
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', data.user.id)
      .single();

    if (profileError) {
      message.textContent = 'تعذر تحديد نوع الحساب.';
      await supabase.auth.signOut();
      return;
    }

    if (profile.role === 'teacher') {
      window.location.href = 'teacher.html';
    } else {
      window.location.href = 'student.html';
    }
  });
}

// إنشاء حساب طالب جديد
const registerForm = document.getElementById('registerForm');

if (registerForm) {
  registerForm.addEventListener('submit', async (event) => {
    event.preventDefault();

    const fullName = document.getElementById('full_name').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const grade = document.getElementById('grade').value;

    message.textContent = 'جارٍ إنشاء الحساب...';

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          full_name: fullName,
          grade: grade
        }
      }
    });

    if (error) {
      message.textContent = 'تعذر إنشاء الحساب: ' + error.message;
      return;
    }

    if (data.session) {
      window.location.href = 'student.html';
    } else {
      message.textContent =
        'تم إنشاء الحساب. راجع بريدك الإلكتروني إذا طُلب منك تأكيده.';
    }
  });
}
