# Andyliang.dev — Portfolio & Blog

A full-stack portfolio and blog application hosted on a home server behind Cloudflare Tunnels.

## Table of Contents

- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Adding Blog Posts](#adding-blog-posts)
- [Viewing Contact Form Submissions](#viewing-contact-form-submissions)
- [Alembic Migrations](#alembic-migrations)
- [Cloudflare Tunnels](#cloudflare-tunnels)
- [Project Structure](#project-structure)

### Tech Stack

- **Frontend:** AstroJS 5 + React 19 (TypeScript/JS)
- **Backend:** FastAPI + SQLModel ORM
- **Database:** MySQL 8.4
- **Migrations:** Alembic
- **Reverse Proxy:** Nginx
- **Containerization:** Docker Compose
- **Networking:** Cloudflare Tunnels

_Note: MySQL is probably overkill for this use case, but I wanted to learn the database engine._

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/Andyliang.dev.git
cd Andyliang.dev
```

### 2. Create the environment file

Create a `.env.docker` file in the project root. Both the `api` and `db` services read from this file.

```env
# MySQL root password (used by the MySQL container on first startup)
MYSQL_ROOT_PASSWORD=your_root_password

# Application database credentials
DB_USER=app
DB_PASSWORD=your_app_password
DB_HOST=db
DB_PORT=3306
DB_NAME=app_db

# These tell MySQL to create the app user/database automatically on first run
MYSQL_USER=app
MYSQL_PASSWORD=your_app_password
MYSQL_DATABASE=app_db

# JWT settings
SECRET_KEY=your_secret_key
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
COOKIE_SECURE=false
```

`DB_USER`/`DB_PASSWORD` and `MYSQL_USER`/`MYSQL_PASSWORD` should match — the `MYSQL_*` vars tell the MySQL container to create that user and database on first boot, and the `DB_*` vars are what the FastAPI backend uses to connect.

### 3. Start the services

```bash
docker compose up -d
```

This starts four containers:

| Service | Internal Port | Exposed Port | Description |
|---------|--------------|--------------|-------------|
| `nginx` | 80 | **18080** | Reverse proxy — main entry point |
| `web` | 4321 | — | Astro frontend (SSR) |
| `api` | 8000 | — | FastAPI backend |
| `db` | 3306 | **13306** | MySQL database |

The app is available at `http://localhost:18080`.

### 4. Run database migrations

The database tables are managed by Alembic. After the containers are running, exec into the `api` container and apply migrations:

```bash
docker compose exec api alembic upgrade head
```

This creates the `users` and `contacts` tables.

### 5. Create the initial admin user

The workspace/admin area requires a user account. Create one interactively:

```bash
docker compose exec -it api python app/create_initial_user.py
```

You'll be prompted to enter a username and password. The password input is hidden.

### 6. Verify

- **Portfolio site:** `http://localhost:18080`
- **Admin login:** `http://localhost:18080/workspace`

---

## Adding Blog Posts

Blog posts live in `portfolio-blog/src/content/posts/`. Each post is a directory containing a Markdown file and any associated images.

### Create a new post

```
portfolio-blog/src/content/posts/
└── my-new-post/
    ├── my-new-post.md
    └── cover.png        (optional)
```

### Frontmatter format

Every post needs this frontmatter at the top of the `.md` file:

```yaml
---
title: 'Your Post Title'
pubDate: 2025-01-15
description: 'A short summary of the post'
tags: ["tag1", "tag2"]
isPublish: true
image:                   # optional
  url: './cover.png'
  alt: 'Alt text'
---

Your markdown content here...
```

**Required fields:**

| Field | Type | Description |
|-------|------|-------------|
| `title` | string | Post title |
| `pubDate` | date | Publication date (YYYY-MM-DD) |
| `description` | string | Short summary |
| `tags` | string[] | Array of tag strings |
| `isPublish` | boolean | Set `false` to hide the post |

**Optional fields:**

| Field | Type | Description |
|-------|------|-------------|
| `image` | object | Cover image with `url` (relative path) and optional `alt` text |

Posts support KaTeX math rendering — use `$...$` for inline and `$$...$$` for display math.

After adding a post, rebuild the frontend container for the changes to take effect:

```bash
docker compose up -d --build web
```

---

## Viewing Contact Form Submissions

There is no admin UI for viewing contact form data yet. To view submissions, connect to MySQL directly:

```bash
# Connect via the exposed port on the host
mysql -h 127.0.0.1 -P 13306 -u app -p app_db
```

Or exec into the database container:

```bash
docker compose exec db mysql -u app -p app_db
```

Useful queries:

```sql
-- View all submissions
SELECT * FROM contacts ORDER BY created_at DESC;

-- Filter by service type
SELECT * FROM contacts WHERE service = 'consulting';

-- Filter by email
SELECT * FROM contacts WHERE email = 'someone@example.com';
```

---

## Alembic Migrations

Migrations are managed from the `api` container. The Alembic config reads the database URL from the same environment variables as the application.

```bash
# Apply all pending migrations
docker compose exec api alembic upgrade head

# Check current migration state
docker compose exec api alembic current

# Generate a new migration after changing models
docker compose exec api alembic revision --autogenerate -m "describe your change"

# Roll back one migration
docker compose exec api alembic downgrade -1
```

Migration files live in `portfolio-backend/alembic/versions/`.

---

## Cloudflare Tunnels

This application is designed to run on a home server and be exposed to the internet via [Cloudflare Tunnels](https://developers.cloudflare.com/cloudflare-one/connections/connect-networks/). The Nginx config trusts Cloudflare IP ranges and extracts the real client IP from the `CF-Connecting-IP` header.

If you're not using Cloudflare Tunnels, the app works fine accessed directly via `http://localhost:18080`. You may want to adjust the Cloudflare-specific IP allowlisting in `nginx/nginx.conf`.

---

## Project Structure

```
├── portfolio-backend/       # FastAPI backend
│   ├── app/
│   │   ├── main.py          # Route definitions
│   │   ├── database.py      # DB connection config
│   │   ├── auth.py          # JWT + cookie auth
│   │   ├── models/          # SQLModel table definitions
│   │   ├── schema/          # Pydantic request/response schemas
│   │   └── crud/            # Business logic
│   └── alembic/             # Migration files
├── portfolio-blog/          # Astro + React frontend
│   └── src/
│       ├── pages/           # File-based routing
│       ├── components/      # UI components (Astro + React)
│       ├── layouts/         # Page layout wrappers
│       ├── content/posts/   # Blog post markdown files
│       └── aboutMe/         # Portfolio data (about, projects)
├── nginx/                   # Nginx reverse proxy config
├── docker-compose.yml
└── .env.docker              # Environment variables (create this)
```
