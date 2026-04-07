const menuToggle = document.getElementById('menuToggle');
const menu = document.getElementById('menu');
const themeButton = document.getElementById('themeButton');
const showMoreBtn = document.getElementById('showMoreBtn');
const extraBio = document.getElementById('extraBio');
const currentYear = document.getElementById('currentYear');
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (menuToggle && menu) {
  menuToggle.addEventListener('click', () => {
    menu.classList.toggle('show');
  });

  document.querySelectorAll('.menu a').forEach(link => {
    link.addEventListener('click', () => {
      menu.classList.remove('show');
    });
  });
}

if (themeButton) {
  themeButton.addEventListener('click', () => {
    document.body.classList.toggle('light-theme');
  });
}

if (showMoreBtn && extraBio) {
  showMoreBtn.addEventListener('click', () => {
    extraBio.classList.toggle('show');
    showMoreBtn.textContent = extraBio.classList.contains('show') ? 'Mostrar menos' : 'Mostrar mais';
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    if (nome === '' || email === '' || mensagem === '') {
      formMessage.textContent = 'Preencha todos os campos antes de enviar.';
      formMessage.style.color = '#ef4444';
      return;
    }

    const emailValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailValido.test(email)) {
      formMessage.textContent = 'Digite um email válido.';
      formMessage.style.color = '#ef4444';
      return;
    }

    formMessage.textContent = 'Mensagem validada com sucesso!';
    formMessage.style.color = '#22c55e';
    contactForm.reset();
  });
}

if (currentYear) {
  currentYear.textContent = new Date().getFullYear();
}

const btn = document.getElementById('backToTop');
window.addEventListener('scroll', ()=>{
  if(window.scrollY > 200){btn.classList.add('show')}
  else{btn.classList.remove('show')}
});
if(btn){
  btn.onclick = ()=> window.scrollTo({top:0,behavior:'smooth'});
}
