const axios = require("axios");

const ProblemCache = require("../models/ProblemCache");
const CacheInfo = require("../models/CacheInfo");

// ======================================================
// Check whether cache needs refresh
// ======================================================
let isRefreshing = false;
const needsRefresh = async () => {

    const cache = await CacheInfo.findOne({
        key: "problemCache"
    });

    // First Time
    if (!cache) {
        return true;
    }

    if (!cache || !cache.lastUpdated) {
    return true;
}

const diff =
    Date.now() -
    cache.lastUpdated.getTime();

    return diff >= 24 * 60 * 60 * 1000;

};

// ======================================================
// Refresh Problem Cache
// ======================================================

const refreshProblemCache = async () => {

    console.log("Refreshing Codeforces Problem Cache...");

    const response = await axios.get(
        "https://codeforces.com/api/problemset.problems"
    );

    if (response.data.status !== "OK") {
        throw new Error("Unable to fetch Codeforces Problems");
    }

    const problems = response.data.result.problems
        .filter(problem => problem.rating);

    const operations = problems.map(problem => ({

        updateOne: {

            filter: {

                contestId: problem.contestId,

                index: problem.index

            },

            update: {

                $set: {

                    contestId: problem.contestId,

                    index: problem.index,

                    name: problem.name,

                    rating: problem.rating,

                    tags: problem.tags

                }

            },

            upsert: true

        }

    }));

    const BATCH_SIZE = 1000;

for (let i = 0; i < operations.length; i += BATCH_SIZE) {

    await ProblemCache.bulkWrite(
        operations.slice(i, i + BATCH_SIZE)
    );

}
    await CacheInfo.findOneAndUpdate(

        {
            key: "problemCache"
        },

        {
            key: "problemCache",

            lastUpdated: new Date()
        },

        {
            upsert: true,
            new: true
        }

    );

    console.log("Problem Cache Updated");

};

// ======================================================
// Public Function
// ======================================================

const ensureProblemCache = async () => {

    if (!(await needsRefresh())) {
        return;
    }

    if (isRefreshing) {
        return;
    }

    try {

        isRefreshing = true;

        await refreshProblemCache();

    }

    finally {

        isRefreshing = false;

    }

};

module.exports = {

    ensureProblemCache,

    refreshProblemCache,

    needsRefresh

};