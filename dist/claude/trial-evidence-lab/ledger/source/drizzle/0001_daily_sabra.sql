CREATE TABLE `research_searches` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`session_id` text NOT NULL,
	`query` text NOT NULL,
	`database` text NOT NULL,
	`keywords_json` text NOT NULL,
	`filters_json` text NOT NULL,
	`result_count` integer,
	`notes` text,
	`searched_at` text NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
--> statement-breakpoint
CREATE INDEX `search_owner_time` ON `research_searches` (`owner`,`searched_at`);