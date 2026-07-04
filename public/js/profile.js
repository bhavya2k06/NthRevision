const changeBtn = document.getElementById("changeHandleBtn");

const modal = document.getElementById("changeHandleModal");

const closeBtn = document.getElementById("closeModal");

if (changeBtn) {

    changeBtn.addEventListener("click", () => {

        modal.classList.remove("hidden");
        modal.classList.add("flex");

    });

}

if (closeBtn) {

    closeBtn.addEventListener("click", () => {

        modal.classList.remove("flex");
        modal.classList.add("hidden");

    });

}

window.addEventListener("click", (e) => {

    if (e.target === modal) {

        modal.classList.remove("flex");
        modal.classList.add("hidden");

    }

});