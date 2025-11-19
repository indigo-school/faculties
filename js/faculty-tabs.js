// Управление табами на страницах факультетов
document.addEventListener("DOMContentLoaded", function () {
  const facultyTabs = document.querySelectorAll(".tab-btn[data-tab]");
  const facultyContents = document.querySelectorAll(".faculty-tab-content");
  const professionBlocks = document.querySelectorAll("[id$='-professions']");

  if (facultyTabs.length === 0) return;

  facultyTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Убираем активный класс со всех табов
      facultyTabs.forEach((t) => t.classList.remove("active"));
      // Добавляем активный класс к текущему табу
      tab.classList.add("active");

      // Скрываем все контенты и блоки профессий
      facultyContents.forEach((content) => {
        content.style.display = "none";
      });
      professionBlocks.forEach((block) => {
        block.style.display = "none";
      });

      // Показываем нужный контент
      const targetId = tab.getAttribute("data-tab");
      const targetContent = document.getElementById(targetId);
      if (targetContent) {
        targetContent.style.display = "block";
      }

      // Показываем соответствующий блок профессий
      let professionId;
      switch (targetId) {
        case "photoshop-content":
          professionId = "photoshop-professions";
          break;
        case "procreate-content":
          professionId = "procreate-professions";
          break;
        case "3d-content":
          professionId = "3d-professions";
          break;
      }

      if (professionId) {
        const professionBlock = document.getElementById(professionId);
        if (professionBlock) {
          professionBlock.style.display = "block";
        }
      }
    });
  });
});
