const loginPage = document.getElementById("login-page");
const dashboardPage = document.getElementById("dashboard-page");

const loginForm = document.getElementById("login-form");
const logoutBtn = document.getElementById("logout-btn");
const signupLink = document.getElementById("signup-link");

const loginError = document.getElementById("login-error");

const problemName = document.getElementById("problem-name");
const platform = document.getElementById("platform");
const tagsContainer = document.getElementById("tags");

const sheetSelect = document.getElementById("sheet-select");
const newSheetBtn = document.getElementById("new-sheet-btn");

const sheetModal = document.getElementById("sheet-modal");
const sheetNameInput = document.getElementById("sheet-name");
const createSheetBtn = document.getElementById("create-sheet");
const cancelSheetBtn = document.getElementById("cancel-sheet");

const hintInput = document.getElementById("hint");
const addBtn = document.getElementById("add-btn");
const message = document.getElementById("message");

const API = "https://nth-revision.onrender.com/api";

let currentProblem = null;

init();

async function init() {

    const { token } = await chrome.storage.local.get("token");

    if (!token) {

        showLogin();

        return;

    }

    try {

        const response = await fetch(`${API}/auth/me`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            await chrome.storage.local.remove("token");

            showLogin();

            return;

        }

        await showDashboard();

    }

    catch (error) {

        console.log(error);

        showLogin();

    }

}

function showLogin() {

    loginPage.classList.remove("hidden");

    dashboardPage.classList.add("hidden");

}

async function showDashboard() {

    loginPage.classList.add("hidden");

    dashboardPage.classList.remove("hidden");

    await loadRevisionSheets();

    await loadCurrentProblem();

}

async function loadRevisionSheets() {

    const { token } = await chrome.storage.local.get("token");

    try {

        const response = await fetch(`${API}/revision-sheet`, {

            headers: {

                Authorization: `Bearer ${token}`

            }

        });

        if (!response.ok) {

            return;

        }

        const sheets = await response.json();

        sheetSelect.innerHTML = "";

        if (!sheets.length) {

            const option = document.createElement("option");

            option.textContent = "No Revision Sheets";

            option.disabled = true;

            option.selected = true;

            sheetSelect.appendChild(option);

            return;

        }

        sheets.forEach(sheet => {

            const option = document.createElement("option");

            option.value = sheet._id;

            option.textContent = sheet.name;

            sheetSelect.appendChild(option);

        });

    }

    catch (error) {

        console.log(error);

    }

}
async function loadCurrentProblem() {

    try {

        const problem = await chrome.runtime.sendMessage({

            type: "GET_CURRENT_PROBLEM"

        });

        if (!problem) {

            currentProblem = null;

            problemName.textContent = "Open a supported problem";

            platform.textContent = "";

            tagsContainer.innerHTML = "";

            return;

        }

        currentProblem = problem;

        problemName.textContent = problem.title;

        platform.textContent = problem.platform;

        tagsContainer.innerHTML = "";

        problem.tags.forEach(tag => {

            const span = document.createElement("span");

            span.textContent = tag;

            tagsContainer.appendChild(span);

        });

    }

    catch (error) {

        console.log(error);

    }

}

loginForm.addEventListener("submit", async e => {

    e.preventDefault();

    loginError.textContent = "";

    const email = document.getElementById("email").value.trim();

    const password = document.getElementById("password").value;

    try {

        const response = await fetch(`${API}/auth/login`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json"

            },

            body: JSON.stringify({

                email,
                password

            })

        });

        const data = await response.json();

        if (!response.ok) {

            loginError.textContent = data.message || "Login failed.";

            return;

        }

        await chrome.storage.local.set({

            token: data.token

        });

        await showDashboard();

    }

    catch (error) {

        console.log(error);

        loginError.textContent = "Unable to connect to server.";

    }

});

logoutBtn.addEventListener("click", async () => {

    await chrome.storage.local.remove("token");

    loginForm.reset();

    loginError.textContent = "";

    message.textContent = "";

    showLogin();

});

signupLink.addEventListener("click", e => {

    e.preventDefault();

    chrome.tabs.create({

        url: "https://nth-revision.onrender.com/auth/signup"

    });

});
newSheetBtn.addEventListener("click", () => {

    message.textContent = "";

    sheetNameInput.value = "";

    sheetModal.classList.remove("hidden");

    sheetNameInput.focus();

});

cancelSheetBtn.addEventListener("click", () => {

    sheetModal.classList.add("hidden");

    sheetNameInput.value = "";

});

createSheetBtn.addEventListener("click", async () => {

    const name = sheetNameInput.value.trim();

    if (!name) {

        return;

    }

    const { token } = await chrome.storage.local.get("token");

    try {

        const response = await fetch(`${API}/revision-sheet`, {

            method: "POST",

            headers: {

                "Content-Type": "application/json",

                Authorization: `Bearer ${token}`

            },

            body: JSON.stringify({

                name

            })

        });

        const data = await response.json();

        if (!response.ok) {

            message.style.color = "#dc2626";

            message.textContent = data.message || "Unable to create revision sheet.";

            return;

        }

        await loadRevisionSheets();

        sheetSelect.value = data._id;

        sheetModal.classList.add("hidden");

        sheetNameInput.value = "";

        message.style.color = "#16a34a";

        message.textContent = "Revision sheet created successfully.";

    }

    catch (error) {

        console.log(error);

        message.style.color = "#dc2626";

        message.textContent = "Unable to connect to server.";

    }

});

sheetModal.addEventListener("click", e => {

    if (e.target === sheetModal) {

        sheetModal.classList.add("hidden");

    }

});
addBtn.addEventListener("click", async () => {

    message.textContent = "";

    if (!currentProblem) {

        message.style.color = "#dc2626";

        message.textContent = "Open a supported problem first.";

        return;

    }

    if (!sheetSelect.value) {

        message.style.color = "#dc2626";

        message.textContent = "Select a revision sheet.";

        return;

    }

    const { token } = await chrome.storage.local.get("token");

    addBtn.disabled = true;

    addBtn.textContent = "Adding...";

    try {

        const response = await fetch(

            `${API}/revision-sheet/${sheetSelect.value}/problem`,

            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify({

                    platform: currentProblem.platform,

                    title: currentProblem.title,

                    url: currentProblem.url,

                    tags: currentProblem.tags,

                    hint: hintInput.value.trim()

                })

            }

        );

        const data = await response.json();

        if (!response.ok) {

            message.style.color = "#dc2626";

            message.textContent = data.message || "Unable to add problem.";

        }

        else {

            message.style.color = "#16a34a";

            message.textContent = "Problem added successfully.";

            hintInput.value = "";

        }

    }

    catch (error) {

        console.log(error);

        message.style.color = "#dc2626";

        message.textContent = "Unable to connect to server.";

    }

    addBtn.disabled = false;

    addBtn.textContent = "Add to Revision Sheet";

});