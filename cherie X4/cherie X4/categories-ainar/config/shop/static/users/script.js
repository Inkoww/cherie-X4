const translations = {
    en: {
        welcome: "Welcome<br>back!",
        loginTitle: "Log in to account",
        emailLabel: "Email",
        passwordLabel: "Password",
        loginBtn: "Log in",
        gglBtn: "Sign up with Google",
        signupText: `Don’t have an account? <a href="#">Sign Up for free</a>`
    },
    ru: {
        welcome: "С<br> возвращением!",
        loginTitle: "Вход в аккаунт",
        emailLabel: "Почта",
        passwordLabel: "Пароль",
        loginBtn: "Вход",
        gglBtn: "Зарегистрироваться с Google",
        signupText: `Нет аккаунта? <a href="#">Зарегистрироваться бесплатно</a>`
    },
    kz: {
        welcome: "Қош <br>келдіңіз!",
        loginTitle: "Аккаунтқа кіру",
        emailLabel: "Пошта",
        passwordLabel: "Құпия сөз",
        loginBtn: "Кіру",
        gglBtn: "Google арқылы кіру",
        signupText: `Аккаунт жоқ па? <a href="#">Тегін тіркелу</a>`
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
