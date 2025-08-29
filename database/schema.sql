-- =========================
-- USERS & AUTH
-- =========================
CREATE TABLE IF NOT EXISTS  users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    password TEXT NOT NULL,
    phone TEXT,
    country TEXT
);

-- =========================
-- SUBSCRIPTIONS
-- =========================
CREATE TABLE IF NOT EXISTS  subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,         -- Mobile, Super, Premium
    price REAL NOT NULL,
    duration TEXT NOT NULL,     -- monthly/yearly
    features TEXT,              -- JSON/CSV array
    limitations TEXT            -- JSON/CSV object
);

CREATE TABLE IF NOT EXISTS  user_subscriptions (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    subscription_id INTEGER NOT NULL,
    expiry_date TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (subscription_id) REFERENCES subscriptions(id)
);

-- =========================
-- PROFILES
-- =========================
CREATE TABLE IF NOT EXISTS  profiles (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    avatar TEXT,
    is_kids BOOLEAN NOT NULL DEFAULT 0,
    age_group TEXT,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

-- =========================
-- CONTENT (Movies/Shows/Sports/Channels)
-- =========================
CREATE TABLE IF NOT EXISTS  content (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    title TEXT NOT NULL,
    type TEXT NOT NULL,              -- movie, series, sports, channel
    description TEXT,
    rating TEXT,
    imdb_rating REAL,
    release_date TEXT,
    thumbnail TEXT,
    is_premium BOOLEAN DEFAULT 0,
    is_hotstar_special BOOLEAN DEFAULT 0
);

-- =========================
-- GENRES
-- =========================
CREATE TABLE IF NOT EXISTS  genres (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS  content_genres (
    content_id INTEGER NOT NULL,
    genre_id INTEGER NOT NULL,
    PRIMARY KEY (content_id, genre_id),
    FOREIGN KEY (content_id) REFERENCES content(id),
    FOREIGN KEY (genre_id) REFERENCES genres(id)
);

-- =========================
-- LANGUAGES
-- =========================
CREATE TABLE IF NOT EXISTS  languages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS  content_languages (
    content_id INTEGER NOT NULL,
    language_id INTEGER NOT NULL,
    type TEXT NOT NULL,              -- audio / subtitle
    PRIMARY KEY (content_id, language_id, type),
    FOREIGN KEY (content_id) REFERENCES content(id),
    FOREIGN KEY (language_id) REFERENCES languages(id)
);

-- =========================
-- SERIES / SEASONS / EPISODES
-- =========================
CREATE TABLE IF NOT EXISTS  seasons (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content_id INTEGER NOT NULL,
    season_number INTEGER NOT NULL,
    year INTEGER,
    description TEXT,
    FOREIGN KEY (content_id) REFERENCES content(id)
);

CREATE TABLE IF NOT EXISTS  episodes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    season_id INTEGER NOT NULL,
    episode_number INTEGER NOT NULL,
    title TEXT NOT NULL,
    duration INTEGER,
    air_date TEXT,
    FOREIGN KEY (season_id) REFERENCES seasons(id)
);

-- =========================
-- SPORTS EVENTS
-- =========================
CREATE TABLE IF NOT EXISTS  sports_events (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content_id INTEGER NOT NULL,
    sport TEXT NOT NULL,
    tournament TEXT,
    match_title TEXT,
    status TEXT,                    -- upcoming/live/completed
    start_time TEXT,
    venue TEXT,
    score TEXT,
    FOREIGN KEY (content_id) REFERENCES content(id)
);

-- =========================
-- LIVE CHANNELS
-- =========================
CREATE TABLE IF NOT EXISTS  channels (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    content_id INTEGER NOT NULL,
    name TEXT NOT NULL,
    category TEXT,
    language TEXT,
    stream_url TEXT,
    is_premium BOOLEAN DEFAULT 0,
    FOREIGN KEY (content_id) REFERENCES content(id)
);

CREATE TABLE IF NOT EXISTS  epg (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    channel_id INTEGER NOT NULL,
    title TEXT NOT NULL,
    start_time TEXT NOT NULL,
    end_time TEXT NOT NULL,
    description TEXT,
    FOREIGN KEY (channel_id) REFERENCES channels(id)
);

-- =========================
-- WATCHLIST
-- =========================
CREATE TABLE IF NOT EXISTS  watchlist (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    content_id INTEGER NOT NULL,
    added_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (content_id) REFERENCES content(id)
);

-- =========================
-- WATCH HISTORY
-- =========================
CREATE TABLE IF NOT EXISTS  watch_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    content_id INTEGER NOT NULL,
    episode_id INTEGER,
    progress INTEGER,            -- percentage
    resume_position INTEGER,     -- seconds
    device TEXT,
    updated_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id),
    FOREIGN KEY (content_id) REFERENCES content(id),
    FOREIGN KEY (episode_id) REFERENCES episodes(id)
);
-- =========================
-- SEARCH HISTORY
-- =========================
CREATE TABLE IF NOT EXISTS search_history (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    query TEXT NOT NULL,
    searched_at TEXT DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id)
);

