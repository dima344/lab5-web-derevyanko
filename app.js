
// Основні обробники для форм авторизації та реєстрації
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  // Валідація і обробка логіну
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;

    const msg = document.getElementById('login-msg');
    if (!email || !password) {
      showMessage(msg, 'Будь ласка, введіть email та пароль.', 'error');
      return;
    }

    // Тут звичайно: запит на сервер; для лабораторної — емуляція успіху
    showMessage(msg, 'Авторизація пройшла успішно (емуляція).', 'success');
    loginForm.reset();
  });

  // Валідація і обробка реєстрації
  registerForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const pass = document.getElementById('password').value;
    const confirm = document.getElementById('confirm-password').value;
    const email = document.getElementById('email').value.trim();
    const terms = document.getElementById('terms').checked;

    const msg = document.getElementById('register-msg');

    if (!email) {
      showMessage(msg, 'Вкажіть email.', 'error');
      return;
    }

    if (pass.length < 6) {
      showMessage(msg, 'Пароль має містити щонайменше 6 символів.', 'error');
      return;
    }

    if (pass !== confirm) {
      showMessage(msg, 'Паролі не співпадають.', 'error');
      return;
    }

    if (!terms) {
      showMessage(msg, 'Потрібно погодитись з умовами використання.', 'error');
      return;
    }

    // Успішна реєстрація (емуляція)
    showMessage(msg, 'Реєстрація пройшла успішно (емуляція).', 'success');
    registerForm.reset();
  });
});

// Утиліта для показу повідомлень
function showMessage(element, text, type) {
  element.textContent = text;
  element.className = 'message ' + (type === 'error' ? 'error' : 'success');
  element.style.display = 'block';
  // автозакриття через 4 секунди
  setTimeout(() => {
    element.style.display = 'none';
  }, 4000);
}


