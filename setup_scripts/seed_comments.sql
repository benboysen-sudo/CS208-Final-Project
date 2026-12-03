-- Optional sample comments so the Comments page has something to show
-- while you are developing. Run after create_comments_table.sql.

USE cs208demo;

INSERT INTO comments (name, message) VALUES
    ('Sample Customer', 'The Classic Glazed is still the best donut downtown.'),
    ('Another Visitor', 'Great cold brew and friendly staff.'),
    ('Third Guest', 'Stopped in on a Saturday morning and loved the cozy feel.');
