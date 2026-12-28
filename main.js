
// الوظائف العامة لمنصة Teacher Academy

document.addEventListener("DOMContentLoaded", () => {
  console.log("Teacher Academy is ready");

  // تحديث سنة حقوق النشر تلقائياً
  const footer = document.querySelector("footer p");

  if (footer) {
    footer.textContent =
      `© ${new Date().getFullYear()} Teacher Academy - جميع الحقوق محفوظة`;
  }
});
