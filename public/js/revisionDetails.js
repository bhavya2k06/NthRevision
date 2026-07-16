const searchInput = document.getElementById("searchProblem");

const problemRows = document.querySelectorAll(".problem-row");

const addProblemBtn = document.getElementById("addProblemBtn");

const emptyAddProblemBtn = document.getElementById("emptyAddProblemBtn");

const manualProblemCard = document.getElementById("manualProblemCard");

const cancelManual = document.getElementById("cancelManual");

document.querySelectorAll(".viewHint").forEach((button) => {
    button.addEventListener("click", () => {
        const id = button.dataset.id;

        const row = document.getElementById(`hint-${id}`);
        const form = document.getElementById(`editForm-${id}`);
        const hintText = document.getElementById(`hintText-${id}`);

        if (!row) return;

        if (row.classList.contains("hidden")) {
            row.classList.remove("hidden");

            if (form) form.classList.add("hidden");

            if (hintText) hintText.classList.remove("hidden");

            button.textContent = "Hide";
        } else {
            row.classList.add("hidden");

            if (form) form.classList.add("hidden");

            if (hintText) hintText.classList.remove("hidden");

            button.textContent = "Hint";
        }
    });
});

document.querySelectorAll(".editHint").forEach((button) => {
    button.addEventListener("click", () => {
        const id = button.dataset.id;

        const row = document.getElementById(`hint-${id}`);
        const form = document.getElementById(`editForm-${id}`);
        const hintText = document.getElementById(`hintText-${id}`);

        if (!row || !form || !hintText) return;

        row.classList.remove("hidden");

        hintText.classList.add("hidden");

        form.classList.remove("hidden");
    });
});

document.querySelectorAll(".cancelEdit").forEach((button) => {
    button.addEventListener("click", () => {
        const id = button.dataset.id;

        const form = document.getElementById(`editForm-${id}`);
        const hintText = document.getElementById(`hintText-${id}`);

        if (!form || !hintText) return;

        form.classList.add("hidden");

        hintText.classList.remove("hidden");
    });
});

if (searchInput) {
    searchInput.addEventListener("input", (e) => {
        const value = e.target.value.toLowerCase();

        problemRows.forEach((row) => {
            const title = row.dataset.title.toLowerCase();

            const id = row.dataset.id;

            const hintRow = document.getElementById(`hint-${id}`);

            if (title.includes(value)) {
                row.style.display = "";
            } else {
                row.style.display = "none";

                if (hintRow) {
                    hintRow.classList.add("hidden");
                }
            }
        });
    });
}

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

        showManualCard,
    );
}

if (emptyAddProblemBtn) {
    emptyAddProblemBtn.addEventListener(
        "click",

        showManualCard,
    );
}

if (cancelManual) {
    cancelManual.addEventListener(
        "click",

        hideManualCard,
    );
}
