from flask import Blueprint, render_template

main = Blueprint("main", __name__)

@main.route("/")
@main.route("/index/")
def index():
    return render_template("index.html")

@main.route("/gallery/")
def gallery():
    return render_template("gallery.html")

@main.route("/events/")
def events():
    return render_template("events.html")

@main.route("/about/")
def about():
    return render_template("about.html")