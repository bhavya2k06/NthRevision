chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {

    if (request.type !== "GET_PROBLEM_DETAILS") {

        return;

    }

    const titleElement = document.querySelector(".problem-statement .title");

    const tagElements = document.querySelectorAll(".tag-box");

    const ratingElement = [...document.querySelectorAll(".tag-box")].find(tag =>
        /^\*\d+$/.test(tag.textContent.trim())
    );

    const tags = [];

    tagElements.forEach(tag => {

        const value = tag.textContent.trim();

        if (!value.startsWith("*")) {

            tags.push(value);

        }

    });

    let rating = null;

    if (ratingElement) {

        rating = Number(ratingElement.textContent.replace("*", ""));

    }

    sendResponse({

        platform: "Codeforces",

        title: titleElement
            ? titleElement.textContent.trim()
            : "",

        tags,

        url: window.location.href

    });

});