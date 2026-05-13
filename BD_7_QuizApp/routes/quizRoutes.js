const express = require("express");
const { searchTeam, confirmTeam } = require("../controllers/searchController");
const { submitQuiz } = require("../controllers/questionController");
const router = express.Router();

router.get("/team",searchTeam);
router.post("/team/confirm",confirmTeam);
router.post("/submit",submitQuiz);

module.exports = router;
