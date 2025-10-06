window.onbeforeunload = () => {
    for (const form  of document.getElementsByTagName("form")) {
        form.reset();
    }
};

document.addEventListener("DOMContentLoaded", () => { 
    const burger = document.querySelector(".burger");
    const navList = document.querySelector("nav");

    if (burger && navList) {
        burger.addEventListener("click", () => {
            navList.classList.toggle("nav-active");
            burger.classList.toggle("toggle-burger");
        });
    } else {
        console.error("Element .burger atau .nav-menu tidak ditemukan.");
    }
});

