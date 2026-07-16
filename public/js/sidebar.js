const sidebar = document.getElementById("sidebar");
const toggle = document.getElementById("sidebarToggle");

const STORAGE_KEY = "sidebarCollapsed";

function collapseSidebar() {
    sidebar.classList.remove("w-64");
    sidebar.classList.add("w-20");

    document.querySelectorAll(".sidebar-text").forEach((text) => {
        text.classList.add("hidden");
    });

    document.querySelectorAll(".sidebar-link").forEach((link) => {
        link.classList.remove("gap-3");
        link.classList.remove("px-4");

        link.classList.add("justify-center");
    });

    localStorage.setItem(STORAGE_KEY, "true");
}

function expandSidebar() {
    sidebar.classList.remove("w-20");
    sidebar.classList.add("w-64");

    document.querySelectorAll(".sidebar-text").forEach((text) => {
        text.classList.remove("hidden");
    });

    document.querySelectorAll(".sidebar-link").forEach((link) => {
        link.classList.remove("justify-center");

        link.classList.add("gap-3");
        link.classList.add("px-4");
    });

    localStorage.setItem(STORAGE_KEY, "false");
}

toggle.addEventListener("click", () => {
    if (sidebar.classList.contains("w-64")) {
        collapseSidebar();
    } else {
        expandSidebar();
    }
});

window.addEventListener("load", () => {
    if (localStorage.getItem(STORAGE_KEY) === "true") {
        collapseSidebar();
    }
});
