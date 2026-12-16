. Project Overview & Goal

MA-Reviews is a cross-media cultural hub where users can search, track, organize, and review books, movies/series, music (albums & tracks), and YouTube videos.

Current Objective: Rapidly deliver a production-ready, portfolio-grade MVP to showcase full-stack engineering skills (clean architecture, caching, relational modeling, and responsive UI).

Development Approach: Fast iteration, clean code, zero boilerplate bloat, and strict adherence to MVP boundaries.

2. Tech Stack & Architecture

Backend: NestJS (TypeScript), class-validator / class-transformer for DTOs, @nestjs/axios for external API integrations.

Database & ORM: PostgreSQL with Prisma ORM.

Caching: Redis (used aggressively for external API search results and item metadata to ensure sub-second responses and prevent rate-limiting).

Frontend: Next.js (App Router), React, TypeScript, Tailwind CSS.

External APIs:

Books: Google Books API

Movies/Series: TMDb API

Music: Deezer API (supports both albums and individual tracks)

Videos: YouTube Data API v3

3. Core Architecture Rules

On-Demand Database Persistence (Zero DB Bloat):

NEVER store raw search results in PostgreSQL. Keep search queries cached exclusively in Redis (with appropriate TTL).

Only persist a MediaItem into PostgreSQL when a user explicitly interacts with it (e.g., writes a review or adds it to a shelf/status list).

Dynamic Routing:

Use direct external IDs for detail routes (e.g., /youtube/[id], /book/[id], /movie/[id], /music/[id]) rather than complex slug-generation logic.

Ghost-Town Prevention (Fallback UX):

Detail pages must never appear empty. Always render official metadata (cover art, synopsis/description, creator/author, release date, and external global ratings where available) alongside a clear call-to-action ("Be the first to review") if no internal community reviews exist yet.

4. UI / UX & Design System Guidelines

Aesthetic: Literary / Editorial inspired. Warm, comfortable, and low eye-strain.

Color Palette:

Light Mode: Soft off-white / cream paper tones (e.g., #F4F1EA / #FAF8F5) with deep charcoal text (#2C2416 / #33291E) and earthy/classic accents (forest green, burgundy). Never use pure #FFFFFF text on bright yellow/mustard backgrounds.

Dark Mode: Soft charcoal / slate-brown backgrounds (e.g., #141619 / #1A1918) with warm ivory/parchment text (#E6E2D8 / #D4D0C5) and muted gold/terracotta accents. Never use pure #000000 backgrounds with pure #FFFFFF text.

Typography & Shapes:

Pair a serif font for editorial headings/titles with a clean sans-serif font for body copy, inputs, and metadata.

Maintain consistent border-radius tokens across cards, inputs, and buttons.

5. Strict MVP Scope (What to Build Now)

AI agents must prioritize and restrict implementation to these core features:

Unified Search: Single search interface with category switching (Books, Movies/Series, Music, YouTube), backed by Redis caching and free of state bugs when switching tabs.

Media Detail Pages: Dedicated pages fetching item details via NestJS proxy endpoints, embedding YouTube players (youtube-nocookie.com/embed/[id]) for videos, and displaying metadata + reviews.

Authentication: Standard JWT-based user registration and login.

User Shelves / Tracking: Ability to save media items under status categories (WANT_TO_CONSUME, IN_PROGRESS, COMPLETED).

Reviews & Ratings: Create, read, update, and delete (CRUD) user reviews (star rating + text) linked to a MediaItem (supports both albums and single tracks for music).

Mood Recommendations: Home widget ("Não sei o que ver ou ouvir") that asks Gemini for 3 suggestions based on the user's local hour and current weather (Open-Meteo, browser geolocation, optional). Suggestions are resolved through the existing search providers and cached in Redis. Never persisted.

User Profile & Basic Metrics: Display user's saved shelves, review history, and a simple monthly completion counter (Prisma count query for items completed in the current month).

6. Out of Scope (Do NOT Implement Yet)

Do not generate code, schemas, or UI placeholders for the following V2 features unless explicitly instructed:

Manual media entry forms or admin moderation/approval queues.

Song lyrics fetching, highlighting, printing, or sharing.

Social graph features (following, blocking, user-to-user taste comparison, activity feeds).

Gamification (watering plants, badges, streaks) or payment gateways / subscriptions.

Automated recommendation engines beyond the hour/weather widget ("Song of the day", taste-based recommendations) or upcoming movie release calendars.

Bulk text import parsing or YouTube timestamp annotations.

7. Coding Standards for AI Agents

No Unnecessary Comments: Write self-documenting code with clear variable/function names. Avoid inline comments unless explaining complex regex or non-obvious workarounds.

Strict Typing: Avoid any in TypeScript. Define clear interfaces/DTOs for all API responses and Prisma payloads.

Error Handling: Always handle external API failures and 404s gracefully using NestJS built-in exceptions (NotFoundException, InternalServerErrorException) and Next.js notFound().

8. Already existing content

If I ask for something, search in the internet if it already exists and gimme the link and ask if I want you to use the already done content.

9. Don't say too much. 
Say only the minimun for me to understand and if possible, arrange the content in graphics
