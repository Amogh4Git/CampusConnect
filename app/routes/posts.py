import os
import uuid

from flask import Blueprint, current_app, flash, redirect, render_template, request, session, url_for
from werkzeug.utils import secure_filename

from app.extensions import db
from app.models import Post, User

posts = Blueprint("posts", __name__)


def _allowed_file(filename: str) -> bool:
    """Return True if the filename has an allowed image extension."""
    if "." not in filename:
        return False
    ext = filename.rsplit(".", 1)[1].lower()
    return ext in current_app.config["ALLOWED_EXTENSIONS"]


def _has_valid_image_signature(file_storage) -> bool:
    """Check leading magic bytes to ensure the uploaded file is a supported image."""
    header = file_storage.stream.read(16)
    file_storage.stream.seek(0)

    if header.startswith(b"\x89PNG\r\n\x1a\n"):
        return True
    if header.startswith(b"\xff\xd8\xff"):
        return True
    if header.startswith((b"GIF87a", b"GIF89a")):
        return True
    if len(header) >= 12 and header[:4] == b"RIFF" and header[8:12] == b"WEBP":
        return True
    return False


@posts.route("/upload/", methods=["GET", "POST"])
def upload():
    user_id = session.get("user_id")
    if not user_id:
        flash("Please log in to upload a memory.", "error")
        return redirect(url_for("auth.login"))

    user = db.session.get(User, user_id)
    if not user:
        session.clear()
        flash("Session expired. Please log in again.", "error")
        return redirect(url_for("auth.login"))

    if request.method == "POST":
        image_file = request.files.get("image")
        caption = request.form.get("caption", "").strip() or None
        anonymous = bool(request.form.get("anonymous"))

        if not image_file or not image_file.filename:
            flash("Please choose an image file to upload.", "error")
            return render_template("upload.html", caption=caption or "")

        safe_name = secure_filename(image_file.filename)
        if not safe_name or not _allowed_file(safe_name):
            flash("Unsupported file type. Allowed: png, jpg, jpeg, webp, gif.", "error")
            return render_template("upload.html", caption=caption or "")

        if not _has_valid_image_signature(image_file):
            flash("Uploaded file is not a valid image.", "error")
            return render_template("upload.html", caption=caption or "")

        ext = safe_name.rsplit(".", 1)[1].lower()
        unique_filename = f"{uuid.uuid4().hex}.{ext}"
        save_path = os.path.join(current_app.config["UPLOAD_FOLDER"], unique_filename)

        image_file.save(save_path)

        post = Post(
            uploader_id=user.id,
            file_name=unique_filename,
            caption=caption,
            verified=False,
            anonymous=anonymous,
        )
        try:
            db.session.add(post)
            db.session.commit()
        except Exception:
            db.session.rollback()
            if os.path.exists(save_path):
                os.remove(save_path)
            flash("Failed to save post. Please try again.", "error")
            return render_template("upload.html", caption=caption or "")

        flash("Memory uploaded successfully!", "success")
        return redirect(url_for("posts.upload"))

    return render_template("upload.html")
