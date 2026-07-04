const timer = document.getElementById("contestTimer");

if (timer) {

    const start = new Date(window.CONTEST_START).getTime();

    const end = start + window.CONTEST_DURATION * 60 * 1000;

    const interval = setInterval(() => {

        let diff = end - Date.now();

        if (diff <= 0) {

            clearInterval(interval);

            timer.innerHTML = "00:00:00";

            document
                .getElementById("completeContestForm")
                ?.submit();

            return;

        }

        const hours = Math.floor(diff / 3600000);

        diff %= 3600000;

        const minutes = Math.floor(diff / 60000);

        diff %= 60000;

        const seconds = Math.floor(diff / 1000);

        timer.innerHTML =
            String(hours).padStart(2, "0") +
            ":" +
            String(minutes).padStart(2, "0") +
            ":" +
            String(seconds).padStart(2, "0");

    }, 1000);

}