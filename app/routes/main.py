from flask import Blueprint, render_template
from sqlalchemy.orm import joinedload

from app.models import Post

main = Blueprint("main", __name__)

@main.route("/")
@main.route("/index/")
def index():
    return render_template("index.html")

@main.route("/gallery/")
def gallery():
    posts = (
        Post.query
        .options(joinedload(Post.uploader))
        .order_by(Post.id.desc())
        .all()
    )
    return render_template("gallery.html", posts=posts)

@main.route("/events/")
def events():
    return render_template("events.html")

@main.route("/about/")
def about():
    return render_template("about.html")