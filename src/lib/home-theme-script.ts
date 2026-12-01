// Общие константы темы главной. Без "use client": скрипт импортирует серверный layout.
export const HOME_THEME_KEY = "asman-home-theme";

// Выполняется в <head> до отрисовки, чтобы не было вспышки другой темы
export const HOME_THEME_SCRIPT = `try{var t=localStorage.getItem("${HOME_THEME_KEY}");if(t==="light"||t==="dark")document.documentElement.setAttribute("data-home-theme",t)}catch(e){}`;
