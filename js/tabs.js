// Управление табами
const tabs = document.querySelectorAll(".tab-btn");
const contents = {
    "Академическое отделение":
        document.getElementById("academic-content"),
    "Эстетическое отделение":
        document.getElementById("aesthetic-content"),
    Дополнительно: document.getElementById("additional-content"),
};

tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
        // Убираем активный класс со всех табов
        tabs.forEach((t) => t.classList.remove("active"));
        // Добавляем активный класс к текущему табу
        tab.classList.add("active");

        // Скрываем все контенты
        Object.values(contents).forEach((content) => {
            content.style.display = "none";
        });

        // Показываем нужный контент
        const targetContent = contents[tab.textContent.trim()];
        if (targetContent) {
            targetContent.style.display = "flex";
        }
    });
});
