const calculateVPR = (contest) => {

    const totalProblems = contest.problems.length;

    const solvedProblems = contest.problems.filter(

        problem => problem.accepted

    );

    if (solvedProblems.length === 0) {

        return {

            vpr: 800,

            solvedCount: 0,

            completion: 0,

            avgSolvedRating: 0,

            speed: 0

        };

    }

    // ==========================
    // Average Solved Rating
    // ==========================

    const avgSolvedRating =

        solvedProblems.reduce(

            (sum, problem) => sum + problem.rating,

            0

        ) / solvedProblems.length;

    // ==========================
    // Completion
    // ==========================

    const completion =

        solvedProblems.length /

        totalProblems;

    // ==========================
    // Speed
    // ==========================

    let lastAccepted = contest.startedAt;

    solvedProblems.forEach(problem => {

        if (

            problem.acceptedAt &&

            problem.acceptedAt > lastAccepted

        ) {

            lastAccepted = problem.acceptedAt;

        }

    });

    let timeTakenMinutes = contest.duration;

    if (contest.startedAt && lastAccepted) {

        timeTakenMinutes =

            (

                lastAccepted -

                contest.startedAt

            ) /

            (1000 * 60);

    }

    const speed = Math.max(

        0,

        1 -

        (

            timeTakenMinutes /

            contest.duration

        )

    );

    // ==========================
    // Final VPR
    // ==========================

    let vpr =

        avgSolvedRating +

        200 * (completion - 0.5) +

        100 * speed;

    vpr = Math.max(

        800,

        Math.min(

            3500,

            vpr

        )

    );

    return {

        vpr: Math.round(vpr),

        solvedCount: solvedProblems.length,

        completion,

        avgSolvedRating,

        speed

    };

};

const updateVirtualRating = (

    oldRating,

    vpr

) => {

    const newRating =

        Math.round(

            oldRating * 0.8 +

            vpr * 0.2

        );

    return {

        newRating,

        ratingChange:

            newRating -

            oldRating

    };

};

module.exports = {

    calculateVPR,

    updateVirtualRating

};