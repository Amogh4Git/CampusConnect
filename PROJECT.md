# Campus Connect

**Campus Connect** is IIIT Lucknow's digital photo library and campus memory archive, built by **Team NexDevs** (Batch '26). It provides a centralized web platform where students can explore campus event categories, browse community-uploaded memories in an interactive lightbox gallery, authenticate with their `@iiitl.ac.in` college email, and upload event photos.

---

## Tech Stack

- **Backend:** Python, Flask (application factory pattern)
- **Database & ORM:** SQLite (default via `sqlite:///campusconnect.db`, configurable with `DATABASE_URL`), Flask-SQLAlchemy, Flask-Migrate
- **Security & Validation:** Werkzeug password hashing (`generate_password_hash` / `check_password_hash`), `secure_filename`, magic-byte image signature verification, `@iiitl.ac.in` email enforcement
- **Frontend:** Jinja2 templates, custom CSS (`app/static/css/style3.css`) using the `Nothing` pixel font (`app/static/fonts/nothing-font-5x7.otf`), and zero-dependency vanilla JavaScript (`app/static/js/script.js`)
- **Configuration & Packages:** `python-dotenv`, `Flask`, `Flask-SQLAlchemy`, `Flask-Migrate`, `Flask-WTF`, `PyMySQL` (see `requirements.txt`)

---

## Project Structure

```text
CampusConnect/
├── run.py                          # Application entry point (creates and runs Flask app)
├── requirements.txt                # Python dependencies
├── ReadMe.md                       # Git contribution guide
├── PROJECT.md                      # Project documentation
├── app/
│   ├── __init__.py                 # create_app() factory, config, error handlers, blueprint registration
│   ├── extensions.py               # Shared SQLAlchemy (db) and Migrate (migrate) instances
│   ├── models.py                   # SQLAlchemy models: User, Post, Comment
│   ├── routes/
│   │   ├── main.py                 # Public pages: /, /index/, /gallery/, /events/, /about/
│   │   ├── auth.py                 # Auth & account pages: /signup/, /login/, /profile/, /logout/
│   │   └── posts.py                # Upload workflow: /upload/
│   └── static/
│       ├── css/
│       │   └── style3.css          # Active dark monochrome theme & Nothing font-face definitions
│       ├── fonts/
│       │   └── nothing-font-5x7.otf
│       ├── img/                    # Static logo and event category imagery
│       ├── js/
│       │   └── script.js           # Navbar, user menu, lightbox viewer, and UI behaviors
│       └── uploads/                # Disk storage for user-uploaded images (gitignored)
└── templates/
    ├── base.html                   # Shared layout: navbar, mobile drawer, flash messages, footer
    ├── index.html                  # Home page with editorial intro and expanding category cards
    ├── gallery.html                # Uploaded memories grid + full-screen lightbox modal
    ├── events.html                 # Events showcase with expanding category cards
    ├── upload.html                 # Authenticated photo upload form
    ├── login.html                  # @iiitl.ac.in student login form
    ├── signup.html                 # @iiitl.ac.in student registration form
    ├── profile.html                # Authenticated user profile details
    └── about.html                  # Platform overview and Team NexDevs member directory
```

---

## Architecture & Core Features

### 1. Application Factory & Configuration (`app/__init__.py`)
- Initializes Flask with `template_folder="../templates"` and loads `.env` values via `python-dotenv`.
- Key config defaults:
  - `SECRET_KEY`: `os.getenv("SECRET_KEY", "dev-secret-key")`
  - `SQLALCHEMY_DATABASE_URI`: `os.getenv("DATABASE_URL", "sqlite:///campusconnect.db")`
  - `UPLOAD_FOLDER`: `<app.static_folder>/uploads` (created automatically if missing)
  - `MAX_CONTENT_LENGTH`: `5 MB` (`5 * 1024 * 1024` bytes), with a `413` error handler redirecting to `/upload/` with a flash alert
  - `ALLOWED_EXTENSIONS`: `{"png", "jpg", "jpeg", "webp", "gif"}`
- Registers three blueprints (`auth`, `main`, `posts`) and runs `db.create_all()` within the application context.

### 2. Data Models (`app/models.py`)
| Model | Table | Key Columns & Relationships |
| --- | --- | --- |
| `User` | `users` | `id`, `username` (indexed), `email` (unique, indexed), `password_hash`; 1-to-many `posts` and `comments` (`cascade="all, delete-orphan"`). |
| `Post` | `posts` | `id`, `uploader_id` (FK -> `users.id`), `file_name`, `caption`, `verified` (boolean), `anonymous` (boolean); belongs to `uploader`. |
| `Comment` | `comments` | `id`, `commenter_id` (FK -> `users.id`), `text`; belongs to `commenter` *(defined in schema; not yet exposed in routes/UI)*. |

### 3. Routes & Pages
- **Public Pages (`main` blueprint — `app/routes/main.py`)**
  - `GET /`, `GET /index/` — Landing page with editorial header and expanding category cards (`Recent Events`, `Cultural Events`, `Sports Events`).
  - `GET /gallery/` — Queries `Post` records ordered newest-first (`Post.id.desc()`) with eager-loaded `Post.uploader`. Renders cards displaying author attribution (`"Anonymous"` if `post.anonymous` is set), verification badge (`"Verified"` or `"Pending Review"`), caption, and post ID (`#CC-XX`).
  - `GET /events/` — Category showcase for `Recent Events`, `Tech Events`, `Cultural Events`, and `Sports Events`.
  - `GET /about/` — Overview of Campus Connect and Team NexDevs roster.
- **Authentication (`auth` blueprint — `app/routes/auth.py`)**
  - `GET, POST /signup/` — Enforces non-empty fields, exact `@iiitl.ac.in` domain (`IIITL_EMAIL_RE`), minimum 6-character password, and unique email check before hashing the password.
  - `GET, POST /login/` — Enforces `@iiitl.ac.in` email, verifies password hash, and stores `user_id` and `username` in Flask `session`.
  - `GET /profile/` — Session-protected view showing the signed-in user's `username` and `email`.
  - `GET /logout/` — Clears the session and redirects to `/login/`.
- **Photo Uploads (`posts` blueprint — `app/routes/posts.py`)**
  - `GET, POST /upload/` — Session-protected upload flow. Validates file presence, extension allowlist, and binary magic bytes (PNG, JPEG, GIF87a/89a, WebP). Saves files under `app/static/uploads/` using a UUID hex filename (`<uuid4>.<ext>`) and rolls back/deletes the file if database commit fails.

### 4. Frontend & Visual Design
- **Theme (`app/static/css/style3.css`):** Dark monochrome Nothing-inspired aesthetic with subtle dot-matrix/radial gradients, glassmorphic pill navigation, expanding category cards, and the local `Nothing` pixel font (`nothing-font-5x7.otf`) applied site-wide through `templates/base.html`.
- **Interactivity (`app/static/js/script.js`):**
  - Responsive mobile navigation drawer (`#menuToggle`, `#mobileMenu`) and authenticated user dropdown (`#userMenuBtn`, `#userMenu`) with `Escape` and outside-click dismissal.
  - Accessible photo lightbox (`#lightbox`) supporting keyboard navigation (`ArrowLeft`, `ArrowRight`, `Escape`, and `Tab` focus trapping) for uploaded gallery items.

---

## Local Setup & Running

1. **Create and activate a virtual environment** (optional if `.venv` already exists):
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   # macOS / Linux:
   source .venv/bin/activate
   ```
2. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```
3. **Configure environment variables** (optional `.env` in the project root):
   ```env
   SECRET_KEY=your-secret-key
   DATABASE_URL=sqlite:///campusconnect.db
   ```
4. **Run the development server:**
   ```bash
   python run.py
   ```
   The app runs in debug mode on `http://127.0.0.1:5000/`.

---

## Team NexDevs (Batch '26)

| Name | Enrollment No. | Branch | GitHub |
| --- | --- | --- | --- |
| Sagnik Goswami | `lcs2026047` | CS | [@sagnikgoswami39](https://github.com/sagnikgoswami39) |
| Atri Basu Neogi | `lcs2026055` | CS | [@Atri-bose](https://github.com/Atri-bose) |
| Suhas Bhargav Pendem | `lcs2026033` | CS | [@suhasbhargav751-pixel](https://github.com/suhasbhargav751-pixel) |
| Amogh Kapde | `lcs2026042` | CS | [@Amogh4Git](https://github.com/Amogh4Git) |
| Naman Kumar | `lcs2026012` | CS | [@nknamankumar10](https://github.com/nknamankumar10) |
| Sthitadhee Das | `lcs2026005` | CS | [@Sthitadhee_Das](https://github.com/Sthitadhee_Das) |
| Prisha Gangwar | `lcs2026003` | CS | [@Prisha-Gangwar](https://github.com/Prisha-Gangwar) |
| Prem Narwade | `lcs2026035` | CS | [@premnarwade276](https://github.com/premnarwade276) |
| Muthamizh Shekhar | `lcs2026038` | CS | [@pro-coder62490](https://github.com/pro-coder62490) |
| Abhigyan Chaudhary | `lcs2026056` | CS | [@ABHIGYAN-CHAUDHARY](https://github.com/ABHIGYAN-CHAUDHARY) |

