CREATE TABLE `research_citations` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`session_id` text NOT NULL,
	`from_id` text NOT NULL,
	`to_id` text NOT NULL,
	`claim` text NOT NULL,
	`locator` text NOT NULL,
	`depth` integer NOT NULL,
	`status` text NOT NULL,
	`created_at` text NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
--> statement-breakpoint
CREATE INDEX `citation_owner_nodes` ON `research_citations` (`owner`,`from_id`,`to_id`);--> statement-breakpoint
CREATE TABLE `research_sessions` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`topic` text NOT NULL,
	`keywords_json` text NOT NULL,
	`status` text NOT NULL,
	`opened_at` text NOT NULL,
	`closed_at` text,
	`summary` text,
	`unresolved_json` text DEFAULT '[]' NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
--> statement-breakpoint
CREATE INDEX `sessions_owner_time` ON `research_sessions` (`owner`,`opened_at`);--> statement-breakpoint
CREATE TABLE `research_sources` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`url` text NOT NULL,
	`title` text NOT NULL,
	`record_json` text NOT NULL,
	`version` integer NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
--> statement-breakpoint
CREATE INDEX `source_owner_url` ON `research_sources` (`owner`,`url`);--> statement-breakpoint
CREATE TABLE `research_studies` (
	`owner` text NOT NULL,
	`id` text NOT NULL,
	`dedupe_key` text NOT NULL,
	`title` text NOT NULL,
	`publication_date` text NOT NULL,
	`search_text` text NOT NULL,
	`record_json` text NOT NULL,
	`version` integer NOT NULL,
	`created_at` text NOT NULL,
	`updated_at` text NOT NULL,
	PRIMARY KEY(`owner`, `id`)
);
--> statement-breakpoint
CREATE UNIQUE INDEX `study_owner_dedupe` ON `research_studies` (`owner`,`dedupe_key`);--> statement-breakpoint
CREATE INDEX `study_owner_updated` ON `research_studies` (`owner`,`updated_at`);--> statement-breakpoint
CREATE TABLE `research_session_studies` (
	`owner` text NOT NULL,
	`session_id` text NOT NULL,
	`study_id` text NOT NULL,
	`saved_at` text NOT NULL,
	PRIMARY KEY(`owner`, `session_id`, `study_id`)
);
--> statement-breakpoint
CREATE TABLE `research_source_versions` (
	`owner` text NOT NULL,
	`source_id` text NOT NULL,
	`version` integer NOT NULL,
	`record_json` text NOT NULL,
	`session_id` text NOT NULL,
	`saved_at` text NOT NULL,
	PRIMARY KEY(`owner`, `source_id`, `version`)
);
--> statement-breakpoint
CREATE TABLE `research_study_versions` (
	`owner` text NOT NULL,
	`study_id` text NOT NULL,
	`version` integer NOT NULL,
	`record_json` text NOT NULL,
	`session_id` text NOT NULL,
	`saved_at` text NOT NULL,
	PRIMARY KEY(`owner`, `study_id`, `version`)
);
