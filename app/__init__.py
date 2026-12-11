import os

from dotenv import load_dotenv
from flask import Flask, flash, redirect, url_for

from app.extensions import db, migrate


def create_app():
    load_dotenv()

    app = Flask(
        __name__,
        template_folder="../templates"
    )

    app.config["SECRET_KEY"] = os.getenv("SECRET_KEY", "dev-secret-key")
    app.config["SQLALCHEMY_DATABASE_URI"] = os.getenv(
        "DATABASE_URL",
        "sqlite:///campusconnect.db"
    )
    app.config["SQLALCHEMY_TRACK_MODIFICATIONS"] = False
    app.config["UPLOAD_FOLDER"] = os.path.join(app.static_folder, "uploads")
    app.config["MAX_CONTENT_LENGTH"] = 5 * 1024 * 1024  # 5 mb
    app.config["ALLOWED_EXTENSIONS"] = {"png", "jpg", "jpeg", "webp", "gif"}

    os.makedirs(app.config["UPLOAD_FOLDER"], exist_ok=True)

    @app.errorhandler(413)
    def file_too_large(_error):
        flash("File is too large. Maximum allowed size is 5 MB.", "error")
        return redirect(url_for("posts.upload"))

    db.init_app(app)
    migrate.init_app(app, db, render_as_batch=True)

    from app import models  # noqa: F401
    from app.routes.auth import auth
    from app.routes.main import main
    from app.routes.posts import posts

    app.register_blueprint(auth)
    app.register_blueprint(main)
    app.register_blueprint(posts)

    with app.app_context():
        db.create_all()

    return app