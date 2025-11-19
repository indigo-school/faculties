// Скрипт для загрузки HTML компонентов через fetch API

// Функция определения базового пути
function getBasePath() {
  const path = window.location.pathname;
  // Если мы в подпапке (например, /faculties/), добавляем ../
  if (path.includes("/faculties/")) {
    return "../";
  }
  return "";
}

// Функция для загрузки компонента
async function loadComponent(componentPath, containerId, targetElement = null) {
  try {
    const response = await fetch(componentPath);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    let html = await response.text();

    // Обновляем пути в загруженном HTML
    const basePath = getBasePath();
    if (basePath) {
      html = updatePathsInHTML(html, basePath);
    }

    // Если указан targetElement, вставляем HTML напрямую
    if (targetElement) {
      targetElement.insertAdjacentHTML("beforeend", html);
      console.log(
        `Component ${componentPath} loaded into targetElement successfully`,
      );
      return;
    }

    const container = document.getElementById(containerId);
    if (container) {
      // Отладочная информация для футера
      if (containerId === "footer-container") {
        console.log("Footer container found:", container);
        console.log("Footer container parent:", container.parentElement);
        console.log(
          "Footer container parent class:",
          container.parentElement?.className,
        );
      }

      container.innerHTML = html;

      // Принудительное обновление стилей
      container.offsetHeight; // Trigger reflow

      // Добавляем небольшую задержку для применения стилей
      await new Promise((resolve) => setTimeout(resolve, 10));

      // Дополнительная отладочная информация для футера после загрузки
      if (containerId === "footer-container") {
        console.log(
          "Footer loaded. Container parent after loading:",
          container.parentElement,
        );
        console.log(
          "Footer container parent class after loading:",
          container.parentElement?.className,
        );
      }

      console.log(`Component ${componentPath} loaded successfully`);
    } else {
      console.warn(`Container with id "${containerId}" not found`);
    }
  } catch (error) {
    console.error(`Error loading component ${componentPath}:`, error);
  }
}

// Функция для динамической загрузки скриптов
function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.onload = resolve;
    script.onerror = reject;
    document.head.appendChild(script);
  });
}

// Функция для обновления путей в HTML
function updatePathsInHTML(html, basePath) {
  // Обновляем пути к изображениям
  html = html.replace(/src="icons\//g, `src="${basePath}icons/`);
  html = html.replace(/src="img\//g, `src="${basePath}img/`);

  // Обновляем пути к favicon
  html = html.replace(/href="favicon_io\//g, `href="${basePath}favicon_io/`);

  // Обновляем ссылки на страницы (включая ссылку логотипа на главную)
  html = html.replace(/href="index\.html"/g, `href="${basePath}index.html"`);
  html = html.replace(/href="about\.html"/g, `href="${basePath}about.html"`);
  html = html.replace(/href="career\.html"/g, `href="${basePath}career.html"`);
  html = html.replace(
    /href="index\.html#departments"/g,
    `href="${basePath}index.html#departments"`,
  );

  return html;
}

// Функция для загрузки компонента favicon в head
async function loadFavicon() {
  const basePath = getBasePath();
  const headElement = document.head;

  await loadComponent(basePath + "components/favicon.html", null, headElement);
}

// Функция для загрузки всех компонентов
async function loadAllComponents() {
  const basePath = getBasePath();

  // Загружаем favicon в head
  await loadFavicon();

  // Загружаем сайдбар
  await loadComponent(
    basePath + "components/sidebar.html",
    "sidebar-container",
  );

  // Загружаем скрипт sidebar.js
  await loadScript(basePath + "js/sidebar.js");

  // Инициализируем сайдбар после загрузки
  if (window.initSidebar) {
    window.initSidebar();
  }

  // Загружаем нижнее меню
  await loadComponent(
    basePath + "components/bottom-nav.html",
    "bottom-nav-container",
  );

  // Загружаем скрипт bottom-nav.js
  await loadScript(basePath + "js/bottom-nav.js");

  // Инициализируем нижнее меню после загрузки
  if (window.initBottomNav) {
    window.initBottomNav();
  }

  // Загружаем футер
  await loadComponent(basePath + "components/footer.html", "footer-container");

  // Дополнительная проверка и принудительное размещение футера
  const footerContainer = document.getElementById("footer-container");
  const contentCenter = document.querySelector(".content-center");

  if (footerContainer && contentCenter) {
    // Проверяем, находится ли футер в правильном месте
    if (!contentCenter.contains(footerContainer)) {
      console.log("Footer container не внутри content-center, перемещаем...");
      contentCenter.appendChild(footerContainer);
    }

    // Принудительно обновляем layout футера
    footerContainer.style.display = "block";
    footerContainer.style.width = "100%";
    footerContainer.offsetHeight; // Trigger reflow

    console.log(
      "Footer перемещен в правильное место:",
      contentCenter.contains(footerContainer),
    );
  }

  console.log("Все компоненты загружены и стили применены");
}

// Загружаем компоненты после полной загрузки страницы
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadAllComponents);
} else {
  // DOM уже загружен
  loadAllComponents();
}
