from flask import Blueprint, render_template

posts = Blueprint("posts", __name__)

@posts.route("/upload/")
def upload():
    return render_template("upload.html")