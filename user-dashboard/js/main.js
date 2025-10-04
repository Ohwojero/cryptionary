// main.js — shared for all pages
document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.querySelector('.menu-toggle');
  const sidebar = document.querySelector('.sidebar');

  if (menuBtn && sidebar) {
    menuBtn.addEventListener('click', () => sidebar.classList.toggle('active'));
  }

  // mark active nav link based on filename
  const links = document.querySelectorAll('.nav a');
  const current = location.pathname.split('/').pop() || 'dashboard.html';
  links.forEach(a=>{
    if(a.getAttribute('href') && a.getAttribute('href').endsWith(current)){
      a.classList.add('active');
    } else {
      a.classList.remove('active');
    }
  });
});
