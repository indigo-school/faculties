// Функция инициализации сайдбара
function initSidebar() {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("toggleBtn");
  const menuItems = document.querySelectorAll("li[data-menu]");

  // Проверка на существование элементов
  if (!sidebar || !toggleBtn) {
    console.warn("Sidebar elements not found, skipping initialization");
    return;
  }

  // Получаем сохраненное состояние из localStorage или используем развернутое по умолчанию
  let isCollapsed = localStorage.getItem("sidebarCollapsed") === "true";

  // Отключаем анимацию при первой загрузке
  sidebar.classList.add("no-transition");

  // Применяем сохраненное состояние к сайдбару
  if (isCollapsed) {
    sidebar.classList.add("collapsed");
    sidebar.classList.remove("expanded");
  } else {
    sidebar.classList.add("expanded");
    sidebar.classList.remove("collapsed");
  }

  // Включаем анимацию после применения состояния
  setTimeout(() => {
    sidebar.classList.remove("no-transition");
  }, 50);

  // Функция для установки активного пункта меню на основе текущей страницы
  function setActiveMenuItem() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split("/").pop() || "index.html";
    const currentHash = window.location.hash;

    // Убираем активный класс со всех пунктов меню
    menuItems.forEach((item) => item.classList.remove("active"));

    // Находим соответствующий пункт меню и делаем его активным
    menuItems.forEach((item) => {
      const link = item.querySelector("a");
      if (link) {
        const href = link.getAttribute("href");

        // Проверяем якорные ссылки
        if (href.includes("#")) {
          const [linkPage, linkHash] = href.split("#");
          if (linkPage === currentPage && currentHash === `#${linkHash}`) {
            item.classList.add("active");
            return;
          }
        }

        // Проверяем обычные ссылки (но только если нет якоря в URL)
        if (
          !currentHash &&
          (href === currentPage ||
            (currentPage === "index.html" && href === "index.html") ||
            (currentPage === "" && href === "index.html"))
        ) {
          item.classList.add("active");
        }
      }
    });
  }

  // Вызываем функцию при инициализации
  setActiveMenuItem();

  // Обновляем активный пункт при изменении якоря в URL
  window.addEventListener("hashchange", setActiveMenuItem);

  // Клик по пункту "Свернуть" — сворачиваем/разворачиваем меню с анимацией.
  toggleBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    isCollapsed = !isCollapsed;
    sidebar.classList.toggle("collapsed", isCollapsed);
    sidebar.classList.toggle("expanded", !isCollapsed);

    // Сохраняем состояние в localStorage
    localStorage.setItem("sidebarCollapsed", isCollapsed);
  });

  // Выделение активного пункта меню, кроме toggleBtn
  menuItems.forEach((item) => {
    item.addEventListener("click", function () {
      if (item === toggleBtn) return;
      menuItems.forEach((mi) => mi.classList.remove("active"));
      item.classList.add("active");
    });
  });

  // Для accessibility: ESC раскрывает меню.
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      isCollapsed = false;
      sidebar.classList.remove("collapsed");
      sidebar.classList.add("expanded");
    }
  });
}

// Экспортируем функцию для использования в components-loader.js
window.initSidebar = initSidebar;
