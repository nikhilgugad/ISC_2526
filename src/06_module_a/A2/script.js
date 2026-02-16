const body = document.querySelector("body");

const dayBtn = document.getElementById("dayBtn");
const nightBtn = document.getElementById("nightBtn");
const sun = document.getElementById("sun");
const moon = document.getElementById("moon");


moon.style.transform = "translateX(350%)"


dayBtn.addEventListener("click", () => {
    body.classList.remove("night");
    moon.style.transform = "translateX(350%)";
    sun.style.transform = "translateX(0%)"
});
nightBtn.addEventListener("click", () => {
    body.classList.add("night");
    sun.style.transform = "translateX(300%)";
    moon.style.transform = "translateX(0%)"
});


