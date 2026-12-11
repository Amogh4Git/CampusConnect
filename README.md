# Campus Connect

**Campus Connect** is IIIT Lucknow's digital photo library and community-curated campus memory archive, built by **Team NexDevs** (Batch '26). It brings together photos from cultural fests, technical hackathons, inter-college sports meets, and campus events in a unified web platform where students can explore galleries and share memories using their `@iiitl.ac.in` account.

---

## Features

- **Institute-Restricted Authentication (`/signup/`, `/login/`, `/profile/`, `/logout/`):**
  - Enforces `@iiitl.ac.in` email addresses via regex validation (`^[a-zA-Z0-9._%+-]+@iiitl\.ac\.in$`).
  - Validates minimum 6-character passwords, enforces unique emails, hashes passwords with Werkzeug, and manages login state via Flask sessions.
- **Validated Photo Uploads (`/upload/`):**
  - Login-required upload workflow accepting `png`, `jpg`, `jpeg`, `webp`, and `gif` files up to `5 MB` (`MAX_CONTENT_LENGTH` with a `413` error handler).
  - Verifies both filename extensions (`secure_filename`) and leading image magic bytes (`_has_valid_image_signature`).
  - Stores uploaded images under `app/static/uploads/` with UUID hex filenames, supports optional captions and anonymous posting (`anonymous`), and rolls back/deletes files if the database commit fails.
- **Interactive Lightbox Gallery (`/gallery/`):**
  - Server-rendered newest-first feed (`Post.id.desc()`) with eager-loaded uploader metadata (`joinedload(Post.uploader)`), verification status (`Verified` / `Pending Review`), and post IDs (`#CC-XX`).
  - Full-screen keyboard-accessible lightbox (`ArrowLeft`, `ArrowRight`, `Escape`, and `Tab` focus trapping) powered by vanilla JS.
- **Event Divisions & About Pages (`/`, `/events/`, `/about/`):**
  - Expanding rectangular category cards for Recent, Cultural, Technical, and Sports events.
  - Project overview and Team NexDevs member directory on `/about/`.
- **Nothing-Inspired Monochrome UI:**
  - Dark `#000000` / `#0E0E0E` aesthetic in `app/static/css/style3.css` with a floating translucent pill navbar, mobile drawer, scrolling archive ticker bar, sticky `UPLOAD` edge tab, and the local `Nothing` pixel font (`app/static/fonts/nothing-font-5x7.otf`) applied site-wide.

---

## Tech Stack

- **Backend:** Python, Flask (application factory pattern in `app/__init__.py`)
- **Database & ORM:** SQLite by default (`sqlite:///campusconnect.db`, overridable via `DATABASE_URL`), Flask-SQLAlchemy, Flask-Migrate
- **Security & Validation:** Werkzeug (`generate_password_hash`, `check_password_hash`, `secure_filename`), custom magic-byte image signature verification
- **Frontend:** Jinja2 templates (`templates/`), custom CSS (`app/static/css/style3.css`), vanilla JavaScript (`app/static/js/script.js`)
- **Dependencies:** `Flask`, `Flask-SQLAlchemy`, `Flask-Migrate`, `Flask-WTF`, `PyMySQL`, `python-dotenv` (see `requirements.txt`)

---

## Project Structure

```text
CampusConnect/
├── run.py                          # Entry point creating and running the Flask app
├── requirements.txt                # Python dependencies
├── ReadMe.md                       # Project README & contribution guide
├── PROJECT.md                      # Detailed technical documentation
├── CampusConnect.pptx              # Project presentation deck
├── app/
│   ├── __init__.py                 # create_app() factory, config, 413 handler, blueprint registration
│   ├── extensions.py               # Shared SQLAlchemy (db) and Migrate (migrate) instances
│   ├── models.py                   # SQLAlchemy models: User, Post, Comment
│   ├── routes/
│   │   ├── main.py                 # /, /index/, /gallery/, /events/, /about/
│   │   ├── auth.py                 # /signup/, /login/, /profile/, /logout/
│   │   └── posts.py                # /upload/
│   └── static/
│       ├── css/style3.css          # Active dark theme & @font-face rules
│       ├── fonts/nothing-font-5x7.otf
│       ├── img/                    # Static logos and event category photos
│       ├── js/script.js            # Navbar, user menu, lightbox, and reveal animations
│       └── uploads/                # Uploaded user images (gitignored)
└── templates/
    ├── base.html                   # Shared layout, navbar, mobile menu, flash stack, footer
    ├── index.html                  # Home page
    ├── gallery.html                # Uploaded memories grid & lightbox modal
    ├── events.html                 # Event categories showcase
    ├── upload.html                 # Photo upload form
    ├── login.html                  # Student login page
    ├── signup.html                 # Student registration page
    ├── profile.html                # Signed-in user profile page
    └── about.html                  # Project overview & Team NexDevs directory
```

---

## Database Schema (`app/models.py`)

| Model | Table | Columns & Relationships |
| --- | --- | --- |
| `User` | `users` | `id` (PK), `username`, `email` (unique), `password_hash`; `posts` & `comments` relationships (`cascade="all, delete-orphan"`). |
| `Post` | `posts` | `id` (PK), `uploader_id` (FK -> `users.id`), `file_name`, `caption`, `verified`, `anonymous`; `uploader` relationship. |
| `Comment` | `comments` | `id` (PK), `commenter_id` (FK -> `users.id`), `text`; `commenter` relationship *(defined in schema for future commenting support)*. |

---

## Local Setup & Running

1. **Clone the repository and enter the project folder:**
   ```bash
   git clone git@github.com:Amogh4Git/CampusConnect.git
   cd CampusConnect
   ```

2. **Create and activate a virtual environment:**
   ```bash
   python -m venv .venv
   # Windows PowerShell:
   .\.venv\Scripts\Activate.ps1
   # macOS / Linux:
   source .venv/bin/activate
   ```

3. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

4. **Configure environment variables** (optional `.env` file in the root):
   ```env
   SECRET_KEY=your-secret-key
   DATABASE_URL=sqlite:///campusconnect.db
   ```

5. **Run the application:**
   ```bash
   python run.py
   ```
   Open `http://127.0.0.1:5000/` in your browser.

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

---

## How to Contribute
### (Open Visual Studio Code, Select your folder, Open integrated terminal { Ctrl + J })

A. **Clone this repo** (USE THIS COMMAND FOR THE FIRST USE ONLY):  
`git clone git@github.com:Amogh4Git/CampusConnect.git`

1. **Make Your Branch:**  
   `git checkout -b <your-branch-name>`

2. **Push your changes:**  
   `git add <Your-edited-files>`  
   `git commit -m "<Your-Message>"`  
   `git push origin <Your-branch-name>`

3. **Pull others' changes:**  
   `git pull origin main`
