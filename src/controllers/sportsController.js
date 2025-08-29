const db = require("../config/database");

// GET /api/sports/live
const getLiveEvents = async (req, res) => {
  try {
    const rows = await db.query(
      `SELECT id, sport, tournament, match_title, status, score 
       FROM sports_events 
       WHERE status = 'live'`
    );

    const liveEvents = rows.map(event => ({
      id: event.id,
      sport: event.sport,
      tournament: event.tournament,
      match: event.match_title,
      status: event.status,
      currentStatus: event.score,
      streamUrl: "live_stream_url", // mock
      scorecardUrl: `/api/sports/${event.id}/scorecard`
    }));

    res.json({ success: true, liveEvents });
  } catch (error) {
    console.error("Error fetching live events:", error);
    res.status(500).json({ success: false, message: "Failed to fetch live events" });
  }
};

// GET /api/sports/:matchId/scorecard
const getScorecard = async (req, res) => {
  const { matchId } = req.params;

  try {
    const event = await db.get(
      `SELECT id, sport, tournament, match_title, status, score, venue, start_time 
       FROM sports_events 
       WHERE id = ?`,
      [matchId]
    );

    if (!event) {
      return res.status(404).json({ success: false, message: "Match not found" });
    }

    res.json({
      success: true,
      scorecard: {
        id: event.id,
        sport: event.sport,
        tournament: event.tournament,
        match: event.match_title,
        status: event.status,
        score: event.score,
        venue: event.venue,
        start_time: event.start_time
      }
    });
  } catch (error) {
    console.error("Error fetching scorecard:", error);
    res.status(500).json({ success: false, message: "Failed to fetch scorecard" });
  }
};

module.exports = { getLiveEvents, getScorecard };
