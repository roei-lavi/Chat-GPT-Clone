-- ChatGPT clone - database
-- Run this file in MySQL Workbench (File > Open SQL Script > Execute)

CREATE DATABASE IF NOT EXISTS chatgpt_db
  DEFAULT CHARACTER SET utf8mb4
  DEFAULT COLLATE utf8mb4_unicode_ci;

USE chatgpt_db;

-- One row per conversation. The UUID tells one conversation apart from another.
CREATE TABLE IF NOT EXISTS conversations (
  id          CHAR(36)  NOT NULL,
  created_at  DATETIME  NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id)
) ENGINE=InnoDB;

-- One row per message. role says who wrote it: the user or the chat (assistant).
CREATE TABLE IF NOT EXISTS messages (
  id               INT                        NOT NULL AUTO_INCREMENT,
  conversation_id  CHAR(36)                   NOT NULL,
  role             ENUM('user', 'assistant')  NOT NULL,
  content          TEXT                       NOT NULL,
  created_at       DATETIME                   NOT NULL DEFAULT CURRENT_TIMESTAMP,
  PRIMARY KEY (id),
  KEY idx_messages_conversation (conversation_id),
  CONSTRAINT fk_messages_conversation
    FOREIGN KEY (conversation_id) REFERENCES conversations (id)
    ON DELETE CASCADE
) ENGINE=InnoDB;
