console.log("loaded")
const createBtn = document.getElementById("createSheetBtn");

const createCard = document.getElementById("createSheetCard");

const cancelBtn = document.getElementById("cancelCreate");

const searchInput = document.getElementById("searchInput");

const sheetCards = document.querySelectorAll(".sheet-card");

if (createBtn) {

    createBtn.addEventListener("click", () => {

        createCard.classList.remove("hidden");

    });

}

if (cancelBtn) {

    cancelBtn.addEventListener("click", () => {

        createCard.classList.add("hidden");

    });

}

if (searchInput) {

    searchInput.addEventListener("input", e => {

        const value = e.target.value.toLowerCase();

        sheetCards.forEach(card => {

            const name = card
                .querySelector(".sheet-name")
                .textContent
                .toLowerCase();

            if (name.includes(value)) {

                card.style.display = "";

            }

            else {

                card.style.display = "none";

            }

        });

    });

}