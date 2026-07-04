const ALL_TOPICS = [

    "implementation",
    "math",
    "greedy",
    "dp",
    "graphs",
    "data structures",
    "binary search",
    "brute force",
    "constructive algorithms",
    "strings",
    "sortings",
    "trees",
    "dfs and similar",
    "bfs",
    "shortest paths",
    "two pointers",
    "bitmasks",
    "number theory",
    "combinatorics",
    "geometry",
    "probabilities",
    "hashing",
    "games",
    "interactive",
    "flows",
    "fft",
    "dsu",
    "divide and conquer",
    "meet-in-the-middle",
    "expression parsing",
    "matrices",
    "schedules",
    "string suffix structures"

];

const topicContainer = document.getElementById("topicContainer");
const selectedTopics = document.getElementById("selectedTopics");
const searchBox = document.getElementById("topicSearch");
const hiddenInput = document.getElementById("topicsInput");

let selected = [];

function updateHiddenInput() {

    hiddenInput.value = selected.join(",");

}

function renderSelected() {

    selectedTopics.innerHTML = "";

    selected.forEach(topic => {

        const chip = document.createElement("div");

        chip.className =
            "flex items-center gap-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-full px-3 py-1 text-sm";

        chip.innerHTML = `
            <span>${topic}</span>
            <button
                type="button"
                class="font-bold text-blue-700">&times;</button>
        `;

        chip.querySelector("button").onclick = () => {

            selected = selected.filter(t => t !== topic);

            renderTopics(searchBox.value);

            renderSelected();

            updateHiddenInput();

        };

        selectedTopics.appendChild(chip);

    });

}

function renderTopics(filter = "") {

    topicContainer.innerHTML = "";

    ALL_TOPICS
        .filter(topic =>
            topic.toLowerCase().includes(filter.toLowerCase())
        )
        .forEach(topic => {

            const row = document.createElement("label");

            row.className =
                "flex items-center gap-2 cursor-pointer";

            row.innerHTML = `
                <input
                    type="checkbox"
                    ${selected.includes(topic) ? "checked" : ""}
                >
                <span>${topic}</span>
            `;

            row.querySelector("input").onchange = function () {

                if (this.checked) {

                    if (!selected.includes(topic)) {

                        selected.push(topic);

                    }

                }

                else {

                    selected = selected.filter(t => t !== topic);

                }

                renderSelected();

                updateHiddenInput();

            };

            topicContainer.appendChild(row);

        });

}

searchBox.addEventListener("input", () => {

    renderTopics(searchBox.value);

});

renderTopics();
renderSelected();