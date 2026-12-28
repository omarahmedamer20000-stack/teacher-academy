
// وظائف الحسابات في Teacher Academy

const Auth = {
  // التحقق من وجود جلسة تسجيل دخول
  isLoggedIn() {
    return false;
  },

  // تسجيل الخروج
  logout() {
    console.log("Logout will be connected to the database later.");
  }
};

window.Auth = Auth;
