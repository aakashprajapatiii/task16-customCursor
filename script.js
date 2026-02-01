let main = document.querySelector("main");
let cursor = document.querySelectorAll(".move");
let allimg = document.querySelectorAll(".icons img");

let num = 0;

allimg.forEach((img, index) => {
    img.addEventListener("click", () => {
        num = index;
    });
});


main.addEventListener("mousemove", (dets) => {

    cursor.forEach(c => c.style.display = "none");

    cursor[num].style.display = "block";
    cursor[num].style.top = `${dets.y}px`;
    cursor[num].style.left = `${dets.x}px`;
    cursor[num].style.transform = `translate(-50%, -50%)`;
});