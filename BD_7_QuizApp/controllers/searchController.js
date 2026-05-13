const Team = require("../models/teamModel");


exports.searchTeam = async (req, res) => {
  try {

    //  Validate request body
    const { teamId } = req.body;

    if (!teamId) {
      return res.status(400).json({
        success: false,
        message: "Team ID is required to search for a team."
      });
    }

    // Attempt to find team by teamId (not MongoDB _id)
    const teamDetails = await Team.findOne({ teamId: teamId });

    // Handle case: team not found
    if (!teamDetails) {
      return res.status(404).json({
        success: false,
        message: `No team found with ID: ${teamId}`
      });
    }

    // Return success response
    return res.status(200).json({
      success: true,
      message: "Team found successfully.",
      teamDetails: teamDetails
    });

  } catch (error) {

    console.error("Error in searchTeam:", error.message);

    // Catch any unexpected DB or server errors
    return res.status(500).json({
      success: false,
      message: "An unexpected error occurred while fetching team details.",
      error: error.message
    });
  }
};

exports.confirmTeam = async (req, res) => {
  try {
    const { teamId } = req.body;
    if (!teamId)
      return res.status(400).json({ success: false, message: "Team ID is required." });

    const team = await Team.findOne({ teamId });
    if (!team)
      return res.status(404).json({ success: false, message: "Team not found." });

    // Optional: prevent re-attempt
    if (team.attempted)
      return res.status(400).json({ success: false, message: "This team has already attempted the quiz." });

    // Mark as attempted
    team.attempted = true;
    await team.save();

    res.status(200).json({
      success: true,
      message: "Team confirmed successfully.",
      team
    });

  } catch (err) {
    res.status(500).json({
      success: false,
      message: "Error confirming team.",
      error: err.message
    });
  }
};
