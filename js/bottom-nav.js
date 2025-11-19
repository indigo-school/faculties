// Функция инициализации нижней навигации
function initBottomNav() {
  const bottomNavItems = document.querySelectorAll(".bottom-nav-item");

  // Проверка на существование элементов
  if (!bottomNavItems || bottomNavItems.length === 0) {
    console.warn("Bottom nav elements not found, skipping initialization");
    return;
  }

  // Функция для установки активного пункта нижней навигации на основе текущей страницы
  function setActiveBottomNavItem() {
    const currentPath = window.location.pathname;
    const currentPage = currentPath.split("/").pop() || "index.html";
    const currentHash = window.location.hash;

    // Убираем активный класс со всех пунктов навигации
    bottomNavItems.forEach((item) => item.classList.remove("active"));

    // Находим соответствующий пункт навигации и делаем его активным
    bottomNavItems.forEach((item) => {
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
  setActiveBottomNavItem();

  // Обновляем активный пункт при изменении якоря в URL
  window.addEventListener("hashchange", setActiveBottomNavItem);

  // Добавляем обработчики кликов
  bottomNavItems.forEach((item) => {
    item.addEventListener("click", () => {
      // Убираем активный класс со всех элементов
      bottomNavItems.forEach((navItem) => navItem.classList.remove("active"));
      // Добавляем активный класс к текущему элементу
      item.classList.add("active");
    });
  });
}

// Экспортируем функцию для использования в components-loader.js
window.initBottomNav = initBottomNav;
