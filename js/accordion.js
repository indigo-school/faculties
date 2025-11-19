// Управление аккордеоном
const accordionItems = document.querySelectorAll(".accordion-item");

accordionItems.forEach((item) => {
    const header = item.querySelector(".accordion-header");

    header.addEventListener("click", () => {
        // Закрываем все остальные элементы аккордеона
        accordionItems.forEach((otherItem) => {
            if (otherItem !== item) {
                otherItem.classList.remove("active");
                const otherIcon = otherItem.querySelector(".accordion-icon");
                if (otherIcon) otherIcon.textContent = "+";
            }
        });

        // Переключаем текущий элемент
        item.classList.toggle("active");
        const icon = item.querySelector(".accordion-icon");
        if (icon) {
            icon.textContent = item.classList.contains("active") ? "-" : "+";
        }
    });
});
