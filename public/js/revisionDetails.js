const searchInput = document.getElementById("searchProblem");

const problemRows = document.querySelectorAll(".problem-row");

const addProblemBtn = document.getElementById("addProblemBtn");

const emptyAddProblemBtn = document.getElementById("emptyAddProblemBtn");

const manualProblemCard = document.getElementById("manualProblemCard");

const cancelManual = document.getElementById("cancelManual");



// ===================================
// View / Hide Hint
// ===================================

document.querySelectorAll(".viewHint").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.id;

        const row = document.getElementById(`hint-${id}`);

        if (!row) return;

        if (row.classList.contains("hidden")) {

            row.classList.remove("hidden");

            button.textContent = "Hide";

        }

        else {

            row.classList.add("hidden");

            button.textContent = "View";

        }

    });

});



// ===================================
// Edit Hint
// ===================================

document.querySelectorAll(".editHint").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.id;

        const row = document.getElementById(`hint-${id}`);

        const form = document.getElementById(`editForm-${id}`);

        if (!row || !form) return;

        row.classList.remove("hidden");

        form.classList.remove("hidden");

    });

});



// ===================================
// Cancel Edit
// ===================================

document.querySelectorAll(".cancelEdit").forEach(button => {

    button.addEventListener("click", () => {

        const id = button.dataset.id;

        const form = document.getElementById(`editForm-${id}`);

        if (!form) return;

        form.classList.add("hidden");

    });

});



// ===================================
// Search
// ===================================

if (searchInput) {

    searchInput.addEventListener("input", e => {

        const value = e.target.value.toLowerCase();

        problemRows.forEach(row => {

            const title = row.dataset.title.toLowerCase();

            const id = row.dataset.id;

            const hintRow = document.getElementById(`hint-${id}`);

            if (title.includes(value)) {

                row.style.display = "";

            }

            else {

                row.style.display = "none";

                if (hintRow) {

                    hintRow.classList.add("hidden");

                }

            }

        });

    });

}



// ===================================
// Manual Add Card
// ===================================

function showManualCard() {

    if (manualProblemCard) {

        manualProblemCard.classList.remove("hidden");

    }

}

function hideManualCard() {

    if (manualProblemCard) {

        manualProblemCard.classList.add("hidden");

    }

}

if (addProblemBtn) {

    addProblemBtn.addEventListener(

        "click",

        showManualCard

    );

}

if (emptyAddProblemBtn) {

    emptyAddProblemBtn.addEventListener(

        "click",

        showManualCard

    );

}

if (cancelManual) {

    cancelManual.addEventListener(

        "click",

        hideManualCard

    );

}