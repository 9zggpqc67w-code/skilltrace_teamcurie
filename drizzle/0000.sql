CREATE TABLE journeys (id TEXT PRIMARY KEY, owner TEXT NOT NULL, name TEXT NOT NULL, phone TEXT NOT NULL, dob TEXT NOT NULL, course TEXT NOT NULL, provider TEXT NOT NULL, batch TEXT NOT NULL, consent INTEGER NOT NULL, enrolled TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE outcomes (id TEXT PRIMARY KEY, owner TEXT NOT NULL, trainee TEXT NOT NULL, status TEXT NOT NULL, salary INTEGER NOT NULL, employer TEXT NOT NULL, joined TEXT NOT NULL, observed TEXT NOT NULL, gap TEXT NOT NULL, reason TEXT NOT NULL);
--> statement-breakpoint
CREATE TABLE checks (id TEXT PRIMARY KEY, owner TEXT NOT NULL, trainee TEXT NOT NULL, day INTEGER NOT NULL, due TEXT NOT NULL, done INTEGER NOT NULL DEFAULT 0);
