const searchInput = document.getElementById("searchContest");

if (searchInput) {

    searchInput.addEventListener("keyup", () => {

        const keyword = searchInput.value.toLowerCase();

        const rows = document.querySelectorAll(".history-row");

        rows.forEach(row => {

            const contestName = row
                .querySelector(".contest-name")
                .textContent
                .toLowerCase();

            if (contestName.includes(keyword)) {

                row.style.display = "";

            }

            else {

                row.style.display = "none";

            }

        });

    });

}