USE kizora;

DELETE FROM sessions;

REVOKE ALL PRIVILEGES ON kizora.* FROM 'kizora_dev'@'%';

GRANT SELECT, INSERT, UPDATE, DELETE ON kizora.* TO 'kizora_dev'@'%';