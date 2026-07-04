const axios = require("axios");

const updateContestStatus = async (contest, codeforcesHandle) => {

    try {

        if (!codeforcesHandle) {
            return contest;
        }

        const response = await axios.get(
            `https://codeforces.com/api/user.status?handle=${codeforcesHandle}`
        );

        if (response.data.status !== "OK") {
            return contest;
        }

        const submissions = response.data.result;

        for (const problem of contest.problems) {

            problem.accepted = false;
            problem.acceptedAt = null;

            for (const submission of submissions) {

                if (
                    submission.verdict === "OK" &&
                    submission.problem.contestId === problem.contestId &&
                    submission.problem.index === problem.index &&
                    contest.startedAt &&
                    new Date(submission.creationTimeSeconds * 1000) >= contest.startedAt
                ) {

                    problem.accepted = true;
                    problem.acceptedAt = new Date(
                        submission.creationTimeSeconds * 1000
                    );

                    break;
                }

            }

        }

        await contest.save();

        return contest;

    }

    catch (error) {

        console.log("Submission Update Error:", error.message);

        return contest;

    }

};

module.exports = {
    updateContestStatus
};