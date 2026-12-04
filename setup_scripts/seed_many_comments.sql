-- Optional: adds 25 extra sample comments (posted 1 to 25 hours ago) so you can
-- see pagination working. Run after create_comments_table.sql.

USE cs208demo;

INSERT INTO comments (name, message, created_at) VALUES
    ('Sam (test 1)', 'Pagination test comment number 1.', NOW() - INTERVAL 1 HOUR),
    ('Jordan (test 2)', 'Pagination test comment number 2.', NOW() - INTERVAL 2 HOUR),
    ('Taylor (test 3)', 'Pagination test comment number 3.', NOW() - INTERVAL 3 HOUR),
    ('Casey (test 4)', 'Pagination test comment number 4.', NOW() - INTERVAL 4 HOUR),
    ('Riley (test 5)', 'Pagination test comment number 5.', NOW() - INTERVAL 5 HOUR),
    ('Morgan (test 6)', 'Pagination test comment number 6.', NOW() - INTERVAL 6 HOUR),
    ('Jamie (test 7)', 'Pagination test comment number 7.', NOW() - INTERVAL 7 HOUR),
    ('Avery (test 8)', 'Pagination test comment number 8.', NOW() - INTERVAL 8 HOUR),
    ('Quinn (test 9)', 'Pagination test comment number 9.', NOW() - INTERVAL 9 HOUR),
    ('Alex (test 10)', 'Pagination test comment number 10.', NOW() - INTERVAL 10 HOUR),
    ('Sam (test 11)', 'Pagination test comment number 11.', NOW() - INTERVAL 11 HOUR),
    ('Jordan (test 12)', 'Pagination test comment number 12.', NOW() - INTERVAL 12 HOUR),
    ('Taylor (test 13)', 'Pagination test comment number 13.', NOW() - INTERVAL 13 HOUR),
    ('Casey (test 14)', 'Pagination test comment number 14.', NOW() - INTERVAL 14 HOUR),
    ('Riley (test 15)', 'Pagination test comment number 15.', NOW() - INTERVAL 15 HOUR),
    ('Morgan (test 16)', 'Pagination test comment number 16.', NOW() - INTERVAL 16 HOUR),
    ('Jamie (test 17)', 'Pagination test comment number 17.', NOW() - INTERVAL 17 HOUR),
    ('Avery (test 18)', 'Pagination test comment number 18.', NOW() - INTERVAL 18 HOUR),
    ('Quinn (test 19)', 'Pagination test comment number 19.', NOW() - INTERVAL 19 HOUR),
    ('Alex (test 20)', 'Pagination test comment number 20.', NOW() - INTERVAL 20 HOUR),
    ('Sam (test 21)', 'Pagination test comment number 21.', NOW() - INTERVAL 21 HOUR),
    ('Jordan (test 22)', 'Pagination test comment number 22.', NOW() - INTERVAL 22 HOUR),
    ('Taylor (test 23)', 'Pagination test comment number 23.', NOW() - INTERVAL 23 HOUR),
    ('Casey (test 24)', 'Pagination test comment number 24.', NOW() - INTERVAL 24 HOUR),
    ('Riley (test 25)', 'Pagination test comment number 25.', NOW() - INTERVAL 25 HOUR);
