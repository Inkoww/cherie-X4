const translations = {
    en: {
        welcome: "Welcome!",
        loginTitle: "Create an account",
        nameLabel: "Name",
        emailLabel: "Email",
        passwordLabel: "Password",
        loginBtn: "Log in",
        gglBtn: "Sign up with Google",
        signupText: `Have an account? <a href="#">Log in</a>`
    },
    ru: {
        welcome: "Добро пожаловать",
        loginTitle: "Вход в аккаунт",
        nameLabel: "Имя",
        emailLabel: "Почта",
        passwordLabel: "Пароль",
        loginBtn: "Создать аккаунт",
        gglBtn: "Зарегистрироваться с Google",
        signupText: `Уже есть аккаунт? <a href="#">Войти</a>`
    },
    kz: {
        welcome: "Қош келдіңіз!",
        loginTitle: "Аккаунт ашу",
        nameLabel: "Аты",
        emailLabel: "Пошта",
        passwordLabel: "Құпия сөз",
        loginBtn: "Кіру",
        gglBtn: "Google арқылы кіру",
        signupText: `Аккаунт бар ма? <a href="#">Кіру</a>`
    }
};

const langSelect = document.getElementById("langSelect");

langSelect.addEventListener("change", () => {
  const selectedLang = langSelect.value;
  const elements = document.querySelectorAll("[data-key]");
  
  elements.forEach(el => {
    const key = el.getAttribute("data-key");
    const translation = translations[selectedLang][key];

    if (translation) {
      if (el.tagName.toLowerCase() === 'button' && el.querySelector('img')) {
        const img = el.querySelector('img');
        let next = img.nextSibling;
        while (next) {
          const tmp = next.nextSibling;
          if (next.nodeType === 3) next.remove();
          next = tmp;
        }

        img.insertAdjacentText('afterend', translation);

      } else {
        el.innerHTML = translation; 
      }
    }
  });
});
