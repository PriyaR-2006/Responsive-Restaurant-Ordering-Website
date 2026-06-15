// =========================
// THE AESTHETIC KITCHEN
// =========================

// Welcome Message

console.log("Welcome to The Aesthetic Kitchen 🍽️");

// Search Function

const searchInput = document.querySelector(".search-box input");
const foodCards = document.querySelectorAll(".food-card");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const searchValue =
            searchInput.value.toLowerCase();

        foodCards.forEach(card => {

            const foodName =
                card.querySelector("h3")
                .textContent
                .toLowerCase();

            if (foodName.includes(searchValue)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}

// Smooth Navbar Highlight

const navLinks =
document.querySelectorAll("nav ul li a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.forEach(item =>
            item.classList.remove("active"));

        link.classList.add("active");

    });

});

// Welcome Popup

window.addEventListener("load", () => {

    setTimeout(() => {

        alert(
            "🍽️ Welcome to The Aesthetic Kitchen!\nEnjoy delicious food and exciting offers."
        );

    }, 1000);

});