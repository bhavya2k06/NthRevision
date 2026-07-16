chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    if (request.type !== "GET_CURRENT_PROBLEM") {
        return;
    }

    chrome.tabs.query(
        {
            active: true,
            currentWindow: true,
        },
        (tabs) => {
            if (!tabs.length) {
                sendResponse(null);

                return;
            }

            chrome.tabs.sendMessage(
                tabs[0].id,

                {
                    type: "GET_PROBLEM_DETAILS",
                },

                (response) => {
                    sendResponse(response);
                },
            );
        },
    );

    return true;
});
