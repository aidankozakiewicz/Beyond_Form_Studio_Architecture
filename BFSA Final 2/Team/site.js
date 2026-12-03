// Beyond Form Studio Architecture — small interactive features

// Filter the team list as the visitor types.
const teamSearch = document.getElementById("teamSearch");

if (teamSearch) {
    teamSearch.addEventListener("input", function () {
        const searchText = teamSearch.value.toLowerCase();
        const teamCards = document.querySelectorAll(".team-card");

        teamCards.forEach(function (card) {
            const cardText = card.textContent.toLowerCase();
            card.style.display = cardText.includes(searchText) ? "" : "none";
        });
    });
}

// Create a Back to Top button on each page.
const topButton = document.createElement("button");
topButton.textContent = "Back to Top";
topButton.className = "back-to-top";
topButton.type = "button";
document.body.appendChild(topButton);

window.addEventListener("scroll", function () {
    if (window.scrollY > 250) {
        topButton.style.display = "block";
    } else {
        topButton.style.display = "none";
    }
});

topButton.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});
