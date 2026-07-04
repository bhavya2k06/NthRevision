console.log("LeetCode content script loaded");
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.type !== "GET_PROBLEM_DETAILS") {

        return;

    }

    let title = "";

    const titleElement =
        document.querySelector("[data-cy='question-title']") ||
        document.querySelector("div.text-title-large") ||
        document.querySelector("h1");

    if (titleElement) {

        title = titleElement.textContent.trim();

    }

    const tags = [];

    document.querySelectorAll("a[href*='/tag/']").forEach(tag => {

        const value = tag.textContent.trim();

        if (value) {

            tags.push(value);

        }

    });

    sendResponse({

        platform: "LeetCode",

        title,

        url: window.location.href,

        tags

    });

});