-- -- =========================
-- -- USERS
-- -- =========================
-- INSERT INTO users (name, email, password, phone, country)
-- VALUES 
-- ('John Doe', 'john@example.com', 'hashed_password', '9876543210', 'India'),
-- ('Jane Smith', 'jane@example.com', 'hashed_password', '8765432109', 'USA');

-- -- =========================
-- -- SUBSCRIPTIONS
-- -- =========================
-- INSERT INTO subscriptions (name, price, duration, features, limitations)
-- VALUES
-- ('Mobile', 149, 'monthly', '["1 screen", "HD"]', '{"max_devices":1}'),
-- ('Super', 299, 'monthly', '["2 screens", "Full HD"]', '{"max_devices":2}'),
-- ('Premium', 499, 'monthly', '["4 screens", "4K UHD"]', '{"max_devices":4}');

-- INSERT INTO user_subscriptions (user_id, subscription_id, expiry_date)
-- VALUES (1, 3, '2025-12-31');

-- -- =========================
-- -- PROFILES
-- -- =========================
-- INSERT INTO profiles (user_id, name, avatar, is_kids, age_group)
-- VALUES 
-- (1, 'John Main', 'avatar_1', 0, '18+'),
-- (1, 'Kiddo', 'avatar_2', 1, '7-12'),
-- (2, 'Jane Main', 'avatar_3', 0, '18+');

-- -- =========================
-- -- GENRES
-- -- =========================
-- INSERT INTO genres (name) VALUES 
-- ('Action'), ('Drama'), ('Comedy'), ('Thriller'), ('Sports');

-- -- =========================
-- -- LANGUAGES
-- -- =========================
-- INSERT INTO languages (name) VALUES 
-- ('English'), ('Hindi'), ('Tamil'), ('Telugu'), ('Malayalam');

-- -- =========================
-- -- CONTENT (Movies, Shows, Sports, Channels)
-- -- =========================
-- INSERT INTO content (title, type, description, rating, imdb_rating, release_date, thumbnail, is_premium, is_hotstar_special)
-- VALUES
-- ('Avengers: Endgame', 'movie', 'Superheroes unite to fight Thanos', 'U/A', 8.5, '2019-04-26', 'avengers_thumbnail', 1, 0),
-- ('Drishyam 2', 'movie', 'Sequel to the blockbuster thriller', 'U/A', 8.2, '2022-11-18', 'drishyam_thumbnail', 1, 0),
-- ('The Family Man', 'series', 'Spy thriller show', 'U/A', 8.8, '2019-09-20', 'familyman_thumbnail', 1, 1),
-- ('India vs Australia', 'sports', 'Cricket ODI match', NULL, NULL, '2025-08-28', 'ind_aus_thumbnail', 0, 0);

-- -- =========================
-- -- CONTENT GENRES
-- -- =========================
-- INSERT INTO content_genres (content_id, genre_id)
-- VALUES
-- (1, 1), -- Avengers -> Action
-- (2, 4), -- Drishyam -> Thriller
-- (3, 4), -- Family Man -> Thriller
-- (3, 2); -- Family Man -> Drama

-- -- =========================
-- -- CONTENT LANGUAGES
-- -- =========================
-- INSERT INTO content_languages (content_id, language_id, type)
-- VALUES
-- (1, 1, 'audio'), (1, 2, 'subtitle'),
-- (2, 2, 'audio'), (2, 5, 'audio'),
-- (3, 2, 'audio'), (3, 1, 'subtitle');

-- -- =========================
-- -- SERIES / SEASONS / EPISODES
-- -- =========================
-- INSERT INTO seasons (content_id, season_number, year, description)
-- VALUES (3, 1, 2019, 'Season 1 of Family Man');

-- INSERT INTO episodes (season_id, episode_number, title, duration, air_date)
-- VALUES 
-- (1, 1, 'Episode 1', 45, '2019-09-20'),
-- (1, 2, 'Episode 2', 50, '2019-09-21');

-- -- =========================
-- -- SPORTS EVENTS
-- -- =========================
-- INSERT INTO sports_events (content_id, sport, tournament, match_title, status, start_time, venue, score)
-- VALUES 
-- (4, 'Cricket', 'ODI Series', 'India vs Australia', 'live', '2025-08-28T15:00:00+05:30', 'Wankhede Stadium, Mumbai', 'IND 156/3 (25.2)');

-- -- =========================
-- -- WATCH HISTORY
-- -- =========================
-- INSERT INTO watch_history (user_id, content_id, episode_id, progress, resume_position, device)
-- VALUES 
-- (1, 1, NULL, 45, 81, 'Mobile'),
-- (1, 3, 1, 30, 500, 'Smart TV');
-- ====== CONTENT ======
-- INSERT INTO content (id, title, type, description, rating, imdb_rating, release_date, thumbnail, is_premium, is_hotstar_special)
-- VALUES
-- (1001, 'The Mandalorian', 'series', 'A lone gunfighter makes his way...', 'U/A 13+', 8.7, '2019-11-12', 'mandalorian_thumb.jpg', 1, 1);

-- INSERT INTO content (id, title, type, description, rating, imdb_rating, release_date, thumbnail, is_premium, is_hotstar_special)
-- VALUES
-- (1002, 'Avengers: Endgame', 'movie', 'After the devastating events...', 'U/A 13+', 8.4, '2019-04-26', 'endgame_thumb.jpg', 1, 1);

-- -- ====== SEASONS ======
-- INSERT INTO seasons (id, content_id, season_number, year, description)
-- VALUES
-- (101, 1001, 1, 2019, 'Season 1 of The Mandalorian');

-- -- ====== EPISODES ======
-- INSERT INTO episodes (id, season_id, title, episode_number, description, duration)
-- VALUES
-- (2001, 101, 'Chapter 1: The Mandalorian', 1, 'The Mandalorian sets out...', 9120),
-- (2002, 101, 'Chapter 2: The Child', 2, 'The Mandalorian must ferry...', 8700);

-- -- ====== STREAMS ======
-- INSERT INTO streams (id, content_id, episode_id, quality, video_url, audio_language, subtitle_language, duration)
-- VALUES
-- (3001, 1001, 2001, '1080p', 'https://stream.hotstar.com/mandalorian_s1e1_1080p.mp4', 'English', 'English', 9120),
-- (3002, 1001, 2001, '720p', 'https://stream.hotstar.com/mandalorian_s1e1_720p.mp4', 'English', 'English', 9120),
-- (3003, 1002, NULL, '1080p', 'https://stream.hotstar.com/avengers_endgame_1080p.mp4', 'English', 'English', 10800);

-- -- ====== WATCH HISTORY (optional for heartbeat test) ======
-- INSERT INTO watch_history (user_id, content_id, episode_id, progress, resume_position, device)
-- VALUES
-- (1, 1001, 2001, 50, 4560, 'web');
-- =========================
-- USERS
-- =========================
-- INSERT INTO users (id, name, email, password, phone, country)
-- VALUES
-- (1, 'Alice', 'alice@example.com', 'hashed_pw1', '1111111111', 'India'),
-- (2, 'Bob',   'bob@example.com',   'hashed_pw2', '2222222222', 'USA');

-- -- =========================
-- -- CONTENT (Movies/Series/Channels)
-- -- =========================
-- INSERT INTO content (id, title, type, description, rating, imdb_rating, release_date, thumbnail, is_premium, is_hotstar_special)
-- VALUES
-- (1001, 'Inception', 'movie', 'A mind-bending thriller by Christopher Nolan', 'PG-13', 8.8, '2010-07-16', 'inception.jpg', 1, 0),
-- (1002, 'Avengers: Endgame', 'movie', 'The final showdown with Thanos', 'PG-13', 8.4, '2019-04-26', 'endgame.jpg', 1, 1),
-- (1003, 'Breaking Bad', 'series', 'A chemistry teacher turns to crime', 'TV-MA', 9.5, '2008-01-20', 'breakingbad.jpg', 0, 0),
-- (1004, 'ESPN Live', 'channel', 'Sports channel with live matches', NULL, NULL, NULL, 'espn.jpg', 0, 0);

-- -- =========================
-- -- GENRES
-- -- =========================
-- INSERT INTO genres (id, name)
-- VALUES
-- (1, 'Action'),
-- (2, 'Drama'),
-- (3, 'Sci-Fi'),
-- (4, 'Sports');

-- INSERT INTO content_genres (content_id, genre_id)
-- VALUES
-- (1001, 3), -- Inception -> Sci-Fi
-- (1002, 1), -- Endgame -> Action
-- (1003, 2), -- Breaking Bad -> Drama
-- (1004, 4); -- ESPN -> Sports

-- -- =========================
-- -- LANGUAGES
-- -- =========================
-- INSERT INTO languages (id, name)
-- VALUES
-- (1, 'English'),
-- (2, 'Hindi');

-- INSERT INTO content_languages (content_id, language_id, type)
-- VALUES
-- (1001, 1, 'audio'),
-- (1001, 2, 'subtitle'),
-- (1002, 1, 'audio'),
-- (1003, 1, 'audio'),
-- (1004, 1, 'audio');

-- -- =========================
-- -- WATCHLIST
-- -- =========================
-- INSERT INTO watchlist (id, user_id, content_id, added_at)
-- VALUES
-- (1, 1, 1001, datetime('now')), -- Alice -> Inception
-- (2, 1, 1003, datetime('now')), -- Alice -> Breaking Bad
-- (3, 2, 1002, datetime('now')); -- Bob   -> Endgame
-- =========================
-- CONTENT (Movies, Series, Sports, Channels)
-- =========================
-- INSERT INTO content (id, title, type, description, rating, imdb_rating, release_date, thumbnail, is_premium, is_hotstar_special)
-- VALUES
-- (2001, 'Inception', 'movie', 'A mind-bending thriller by Christopher Nolan', 'PG-13', 8.8, '2010-07-16', 'inception.jpg', 1, 0),
-- (2002, 'Avengers: Endgame', 'movie', 'The final showdown with Thanos', 'PG-13', 8.4, '2019-04-26', 'endgame.jpg', 1, 1),
-- (2003, 'Breaking Bad', 'series', 'A chemistry teacher turns to crime', 'TV-MA', 9.5, '2008-01-20', 'breakingbad.jpg', 0, 0),
-- (2004, 'Money Heist', 'series', 'A Spanish heist crime drama', 'TV-MA', 8.2, '2017-05-02', 'moneyheist.jpg', 0, 1),
-- (2005, 'World Cup Final', 'sports', 'Cricket World Cup Final Match', NULL, NULL, '2023-11-19', 'worldcup.jpg', 0, 0),
-- (2006, 'ESPN Live', 'channel', 'Sports channel with live matches', NULL, NULL, NULL, 'espn.jpg', 0, 0),
-- (2007, 'National Geographic', 'channel', 'Documentary and wildlife shows', NULL, NULL, NULL, 'natgeo.jpg', 0, 0);

-- -- =========================
-- -- GENRES
-- -- =========================
-- INSERT INTO genres (id, name)
-- VALUES
-- (10, 'Action'),
-- (11, 'Drama'),
-- (12, 'Sci-Fi'),
-- (13, 'Sports'),
-- (14, 'Documentary');

-- INSERT INTO content_genres (content_id, genre_id)
-- VALUES
-- (2001, 12), -- Inception -> Sci-Fi
-- (2002, 10), -- Endgame -> Action
-- (2003, 11), -- Breaking Bad -> Drama
-- (2004, 11), -- Money Heist -> Drama
-- (2005, 13), -- World Cup -> Sports
-- (2006, 13), -- ESPN -> Sports
-- (2007, 14); -- NatGeo -> Documentary

-- -- =========================
-- -- LANGUAGES
-- -- =========================
-- INSERT INTO languages (id, name)
-- VALUES
-- (10, 'English'),
-- (11, 'Hindi'),
-- (12, 'Spanish');

-- INSERT INTO content_languages (content_id, language_id, type)
-- VALUES
-- (2001, 10, 'audio'),
-- (2001, 11, 'subtitle'),
-- (2002, 10, 'audio'),
-- (2002, 11, 'audio'),
-- (2003, 10, 'audio'),
-- (2004, 12, 'audio'),
-- (2005, 10, 'audio'),
-- (2006, 10, 'audio'),
-- (2007, 10, 'audio');

-- -- =========================
-- -- SEARCH HISTORY (for trending demo)
-- -- =========================
-- INSERT INTO search_history (user_id, query, searched_at)
-- VALUES
-- (1, 'Inception', datetime('now', '-1 day')),
-- (1, 'Breaking Bad', datetime('now', '-2 day')),
-- (2, 'Avengers', datetime('now', '-1 hour')),
-- (2, 'ESPN', datetime('now', '-3 hours')),
-- (1, 'Money Heist', datetime('now', '-4 hours')),
-- (1, 'World Cup', datetime('now', '-5 hours')),
-- (2, 'Inception', datetime('now', '-6 hours'));

-- ===============================
-- Channels
-- ===============================
INSERT INTO channels (content_id, name, category, language, stream_url, is_premium)
VALUES
(2001, 'Star Sports 1', 'Sports', 'English', 'http://streams.example.com/star-sports-1.m3u8', 1),
(2002, 'Sony Six', 'Sports', 'English', 'http://streams.example.com/sony-six.m3u8', 0),
(2003, 'HBO', 'Movies', 'English', 'http://streams.example.com/hbo.m3u8', 1),
(2004, 'Star Movies', 'Movies', 'Hindi', 'http://streams.example.com/star-movies.m3u8', 0),
(2005, 'Cartoon Network', 'Kids', 'English', 'http://streams.example.com/cartoon-network.m3u8', 0),
(2006, 'NDTV 24x7', 'News', 'English', 'http://streams.example.com/ndtv-24x7.m3u8', 0);

-- ===============================
-- EPG (Electronic Program Guide)
-- ===============================
INSERT INTO epg (channel_id, title, start_time, end_time, description)
VALUES
-- Star Sports 1
(1, 'Live Cricket: India vs Australia', '14:00', '23:00', 'Coverage of the 1st ODI match'),
(1, 'Sports Highlights', '23:00', '00:00', 'Match highlights and expert analysis'),

-- Sony Six
(2, 'WWE Raw', '20:00', '23:00', 'Weekly wrestling entertainment'),
(2, 'Football Tonight', '23:00', '01:00', 'Live coverage of UEFA matches'),

-- HBO
(3, 'Avengers: Endgame', '18:00', '21:00', 'Epic Marvel superhero movie'),
(3, 'The Dark Knight', '21:00', '23:30', 'Batman faces Joker in Gotham City'),

-- Star Movies
(4, '3 Idiots', '19:00', '22:00', 'Bollywood blockbuster comedy-drama'),
(4, 'KGF Chapter 2', '22:00', '00:30', 'Indian action drama film'),

-- Cartoon Network
(5, 'Tom & Jerry', '16:00', '17:00', 'Classic cartoon comedy'),
(5, 'Ben 10', '17:00', '18:00', 'Animated superhero adventures'),

-- NDTV 24x7
(6, 'Evening News Bulletin', '18:00', '19:00', 'Top headlines of the day'),
(6, 'Debate Hour', '21:00', '22:00', 'Panel discussion on current issues');
