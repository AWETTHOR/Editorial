//  variabbles

const barsElem = document.getElementById("fa-bars");
console.log(barsElem);

barsElem.addEventListener("click", () => {

    // container
    const mainSection = document.querySelector(".main-section");
    mainSection.classList.toggle("toggle");

    // move barElement to right   
    barsElem.classList.toggle("active");
})