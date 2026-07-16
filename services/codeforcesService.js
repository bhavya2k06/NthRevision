const ProblemCache = require("../models/ProblemCache");

const generateContestFromCF = async ({
    minRating,
    maxRating,
    problemCount,
    topics,
}) => {
    try {
        const match = {
            rating: {
                $gte: Number(minRating),
                $lte: Number(maxRating),
            },
        };

        // Apply topic filter only if user selected topics
        if (topics && topics.length > 0) {
            match.tags = {
                $in: topics,
            };
        }

        // Fetch random unique problems
        const generatedProblems = await ProblemCache.aggregate([
            {
                $match: match,
            },

            {
                $sample: {
                    size: Number(problemCount),
                },
            },
        ]);

        // Not enough problems
        if (generatedProblems.length < Number(problemCount)) {
            throw new Error(
                "Not enough problems found for the selected filters.",
            );
        }

        // Fisher-Yates Shuffle
        for (let i = generatedProblems.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));

            [generatedProblems[i], generatedProblems[j]] = [
                generatedProblems[j],
                generatedProblems[i],
            ];
        }

        return generatedProblems.map((problem) => ({
            contestId: problem.contestId,

            index: problem.index,

            name: problem.name,

            rating: problem.rating,

            tags: problem.tags,

            url: `https://codeforces.com/problemset/problem/${problem.contestId}/${problem.index}`,

            accepted: false,

            acceptedAt: null,
        }));
    } catch (error) {
        console.log(error);

        throw error;
    }
};

module.exports = {
    generateContestFromCF,
};
