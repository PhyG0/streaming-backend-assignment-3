const express = require('express');
const bodyParser = require('body-parser');
const db = require('./config/database');

const authRoutes = require('./routes/authRoutes');
const profileRoutes = require('./routes/profileRoutes.js');
const contentRoutes = require('./routes/contentRoutes.js')
const streamRoutes = require('./routes/streamRoutes.js')
const sportsRoutes = require('./routes/sportsRoutes.js')
const watchlistRoutes = require('./routes/watchlist.js')
const searchRoutes = require('./routes/searchRoutes.js')
const channelRoutes = require('./routes/channelRoutes.js')
const subscriptionRoutes = require('./routes/subscriptionRoutes.js')

const app = express();
app.use(bodyParser.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/profiles', profileRoutes)
app.use('/api/content/', contentRoutes)
app.use('/api/stream/', streamRoutes)
app.use('/api/sports', sportsRoutes)
app.use('/api/watchlist', watchlistRoutes)
app.use('/api/search', searchRoutes)
app.use('/api/channels', channelRoutes)
app.use('/api/subscription', subscriptionRoutes)

async function setup() {
    await db.connect();
    await db.initializeSchema()
    // await db.seedDatabase()
}

setup();

app.listen(3000, () => {
    console.log("Server running on PORT ", 3000)
})