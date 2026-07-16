const axios = require("axios");

const updateContestStatus = async (contest, codeforcesHandle) => {
    try {
        if (!codeforcesHandle) {
            return contest;
        }

        const response = await axios.get(
            `https://codeforces.com/api/user.status?handle=${codeforcesHandle}`,
        );

        if (response.data.status !== "OK") {
            return contest;
        }

        const submissions = response.data.result;

        const solved = new Map();

        for (const submission of submissions) {
            if (
                submission.verdict !== "OK" ||
                !contest.startedAt ||
                new Date(submission.creationTimeSeconds * 1000) <
                    contest.startedAt
            ) {
                continue;
            }

            const key = `${submission.problem.contestId}-${submission.problem.index}`;

            if (!solved.has(key)) {
                solved.set(
                    key,
                    new Date(submission.creationTimeSeconds * 1000),
                );
            }
        }

        for (const problem of contest.problems) {
            problem.accepted = false;
            problem.acceptedAt = null;

            const key = `${problem.contestId}-${problem.index}`;

            if (solved.has(key)) {
                problem.accepted = true;
                problem.acceptedAt = solved.get(key);
            }
        }

        await contest.save();

        return contest;
    } catch (error) {
        console.log("Submission Update Error:", error.message);

        return contest;
    }
};

module.exports = {
    updateContestStatus,
};
