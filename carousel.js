document.addEventListener("DOMContentLoaded", () => {

    const track = document.querySelector(".testi-track");
    const cards = document.querySelectorAll(".testi-card");
    const prevBtn = document.getElementById("testi-prev");
    const nextBtn = document.getElementById("testi-next");

    let currentPage = 0;

    const cardsPerPage = 1;
    const totalPages = Math.ceil(cards.length / cardsPerPage);

    const cardWidth = cards[0].offsetWidth + 40; // 350 + gap
    const pageWidth = cardWidth * cardsPerPage;

    function update() {
        track.style.transform = `translateX(-${currentPage * pageWidth}px)`;
    }

    nextBtn.addEventListener("click", () => {
        currentPage++;
        if (currentPage >= totalPages) currentPage = totalPages - 1;
        update();
    });

    prevBtn.addEventListener("click", () => {
        currentPage--;
        if (currentPage < 0) currentPage = 0;
        update();
    });
});


