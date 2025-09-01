// بعد تحميل الصفحة، نعطي الرسالة كلاس show عشان تظهر ببطء
window.addEventListener("load", () => {
  document.querySelector(".message").classList.add("show");
});