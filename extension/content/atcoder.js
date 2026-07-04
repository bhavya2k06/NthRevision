chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.type !== "GET_PROBLEM_DETAILS") {

        return;

    }

    const titleElement = document.querySelector(".h2");

    const title = titleElement
        ? titleElement.textContent.trim()
        : "";

    const tags = [];

    sendResponse({

        platform: "AtCoder",

        title,

        url: window.location.href,

        tags

    });

});