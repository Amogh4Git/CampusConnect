import os

from dotenv import load_dotenv
from flask import Flask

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