const RevisionSheet = require("../models/revisionSheet");

const getRevisionSheets = async (req, res) => {

    try {

        const sheets = await RevisionSheet.find({

            user: req.user._id

        }).sort({

            createdAt: -1

        });

        return res.json(sheets);

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            message: "Something went wrong."

        });

    }

};

const createRevisionSheet = async (req, res) => {

    try {

        const { name } = req.body;

        if (!name || !name.trim()) {

            if (req.originalUrl.startsWith("/api")) {

                return res.status(400).json({

                    message: "Sheet name is required"

                });

            }

            return res.redirect("/revision");

        }

        const sheet = await RevisionSheet.create({

            user: req.user._id,

            name: name.trim(),

            problems: []

        });

        if (req.originalUrl.startsWith("/api")) {

            return res.status(201).json(sheet);

        }

        return res.redirect("/revision");

    }

    catch (error) {

        console.log(error);

        return res.status(500).send("Internal Server Error");

    }

};
const addProblemToSheet = async (req, res) => {

    try {

        const { sheetId } = req.params;

        const {
            platform,
            title,
            url,
            tags,
            hint
        } = req.body;

        const sheet = await RevisionSheet.findOne({

            _id: sheetId,

            user: req.user._id

        });

        if (!sheet) {

            return res.status(404).json({

                message: "Revision sheet not found."

            });

        }

        const alreadyExists = sheet.problems.some(problem => {

            return problem.url === url;

        });

        if (alreadyExists) {

            return res.status(400).json({

                message: "Problem already exists in this sheet."

            });

        }

        sheet.problems.push({

            platform,
            title,
            url,
            tags,
            hint

        });

        await sheet.save();

        return res.status(200).json({

            message: "Problem added successfully."

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).json({

            message: "Something went wrong."

        });

    }

};
const getRevisionHome = async (req, res) => {

    try {

        const sheets = await RevisionSheet.find({

            user: req.user._id

        }).sort({

            updatedAt: -1

        });

        const totalProblems = sheets.reduce(

            (count, sheet) => count + sheet.problems.length,

            0

        );

        const latestSheet =

            sheets.length > 0

                ? sheets[0].name

                : "-";

        const pageState =

            sheets.length === 0

                ? "empty"

                : "home";

        return res.render("revision/home", {

            user: req.user,

            sheets,

            totalProblems,

            latestSheet,

            pageState

        });

    }

    catch (error) {

        console.log(error);

        return res.status(500).send("Internal Server Error");

    }

};
const deleteRevisionSheet = async (req, res) => {

    try {

        const sheet = await RevisionSheet.findOne({

            _id: req.params.id,

            user: req.user._id

        });

        if (!sheet) {

            return res.status(404).send("Revision Sheet not found");

        }

        await sheet.deleteOne();

        return res.redirect("/revision");

    }

    catch (error) {

        return res.status(500).send(error.message);

    }

};
const getRevisionDetails = async (req, res) => {

    try {

        const sheet = await RevisionSheet.findOne({

            _id: req.params.id,

            user: req.user._id

        });

        if (!sheet) {

            return res.status(404).send("Revision Sheet Not Found");

        }

        res.render(

            "revision/details",

            {

                user: req.user,

                sheet

            }

        );

    }

    catch (error) {

        console.log(error);

        res.status(500).send("Internal Server Error");

    }

};
const deleteProblem = async (req, res) => {

    try {

        const { sheetId, problemId } = req.params;

        const sheet = await RevisionSheet.findOne({

            _id: sheetId,

            user: req.user._id

        });

        if (!sheet) {

            return res.status(404).send("Revision Sheet Not Found");

        }

        sheet.problems = sheet.problems.filter(problem =>

            problem._id.toString() !== problemId

        );

        await sheet.save();

        return res.redirect(`/revision/${sheetId}`);

    }

    catch (error) {

        console.log(error);

        return res.status(500).send("Internal Server Error");
    }
};
const axios = require("axios");

const addProblemManually = async (req, res) => {

    try {

        const { sheetId } = req.params;

        const { url, hint } = req.body;

        const sheet = await RevisionSheet.findOne({

            _id: sheetId,

            user: req.user._id

        });

        if (!sheet) {

            return res.status(404).send("Revision Sheet Not Found");

        }

        let title = "";

        let platform = "";

        let tags = [];



        // =========================
        // CODEFORCES
        // =========================

        if (url.includes("codeforces.com")) {

            platform = "Codeforces";

            const match = url.match(

                /contest\/(\d+)\/problem\/([A-Z0-9]+)|problemset\/problem\/(\d+)\/([A-Z0-9]+)/

            );

            if (!match) {

                return res.send("Invalid Codeforces URL");

            }

            const contestId = match[1] || match[3];

            const index = match[2] || match[4];

            const response = await axios.get(

                "https://codeforces.com/api/problemset.problems"

            );

            const problems = response.data.result.problems;

            const problem = problems.find(

                p =>

                    p.contestId == contestId &&

                    p.index == index

            );

            if (!problem) {

                return res.send("Problem not found");

            }

            title = problem.name;

            tags = problem.tags;

        }



        // =========================
        // LEETCODE
        // =========================

        else if (url.includes("leetcode.com")) {

            platform = "LeetCode";

            const slug =

                url

                    .split("/problems/")[1]

                    .split("/")[0];

            title = slug

                .split("-")

                .map(

                    word =>

                        word.charAt(0).toUpperCase() +

                        word.slice(1)

                )

                .join(" ");

        }



        // =========================
        // ATCODER
        // =========================

        else if (url.includes("atcoder.jp")) {

            platform = "AtCoder";

            title = url.split("/tasks/")[1];

        }



        else {

            return res.send(

                "Unsupported Platform"

            );

        }



        sheet.problems.push({

            title,

            platform,

            url,

            tags,

            hint

        });

        await sheet.save();

        res.redirect(

            `/revision/${sheetId}`

        );

    }

    catch (error) {

        console.log(error);

        res.status(500).send(

            "Internal Server Error"

        );

    }

};
module.exports = {
    getRevisionDetails,
    getRevisionSheets,
    createRevisionSheet,
    addProblemToSheet,
    getRevisionHome,
    deleteRevisionSheet, 
    deleteProblem,
    addProblemManually
};
