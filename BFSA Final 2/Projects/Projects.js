const projectCards = document.querySelectorAll(".project-card");

projectCards.forEach(function(card) {
    card.style.cursor = "pointer";
    card.style.transition = "background-color 0.3s ease, color 0.3s ease, transform 0.3s ease";
    
    const details = card.querySelector(".project-details");

    card.addEventListener("click", function() {
        details.classList.toggle("d-none");
        const isExpanded = card.classList.contains("is-expanded");
        if (isExpanded) {
            card.style.backgroundColor = "";
            card.style.color = "";
            card.querySelectorAll(".card-title, .card-text, .small")
                .forEach(function(element) {
                    element.style.color = "";
                });
            card.classList.remove("is-expanded");
        } else {
            card.style.backgroundColor = "black";
            card.style.color = "white";
            card.querySelectorAll(".card-title, .card-text, .small")
                .forEach(function(element) {
                    element.style.color = "white";
                });
            card.classList.add("is-expanded");
        }
    });
    card.addEventListener("mouseenter", function() {
        card.style.transform = "translateY(-7px)";
    });
    card.addEventListener("mouseleave", function() {
        card.style.transform = "translateY(0)";
    });
});
