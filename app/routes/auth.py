import re

from flask import Blueprint, flash, redirect, render_template, request, session, url_for
from werkzeug.security import check_password_hash, generate_password_hash

from app.extensions import db
from app.models import User

auth = Blueprint("auth", __name__)

IIITL_EMAIL_RE = re.compile(r"^[a-zA-Z0-9._%+-]+@iiitl\.ac\.in$")


def is_valid_iiitl_email(email: str) -> bool:
    """Return True only when the email uses the exact iiitl.ac.in domain."""
    return bool(IIITL_EMAIL_RE.fullmatch(email))


@auth.route("/signup/", methods=["GET", "POST"])
def signup():
    if request.method == "POST":
        username = request.form.get("username", "").strip()
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        if not username or not email or not password:
            flash("All fields are required.", "error")
            return render_template("signup.html", username=username, email=email)

        if not is_valid_iiitl_email(email):
            flash("Only @iiitl.ac.in email addresses are allowed.", "error")
            return render_template("signup.html", username=username, email=email)

        if len(password) < 6:
            flash("Password must be at least 6 characters long.", "error")
            return render_template("signup.html", username=username, email=email)

        if User.query.filter_by(email=email).first():
            flash("An account with this email already exists.", "error")
            return render_template("signup.html", username=username, email=email)

        user = User(
            username=username,
            email=email,
            password_hash=generate_password_hash(password),
        )
        db.session.add(user)
        db.session.commit()

        flash("Account created successfully. Please log in.", "success")
        return redirect(url_for("auth.login"))

    return render_template("signup.html")


@auth.route("/login/", methods=["GET", "POST"])
def login():
    if request.method == "POST":
        email = request.form.get("email", "").strip().lower()
        password = request.form.get("password", "")

        if not is_valid_iiitl_email(email):
            flash("Only @iiitl.ac.in email addresses can sign in.", "error")
            return render_template("login.html", email=email)

        user = User.query.filter_by(email=email).first()
        if not user or not check_password_hash(user.password_hash, password):
            flash("Invalid email or password.", "error")
            return render_template("login.html", email=email)

        session["user_id"] = user.id
        session["username"] = user.username
        flash(f"Welcome, {user.username}!", "success")
        return redirect(url_for("main.index"))

    return render_template("login.html")


@auth.route("/profile/")
def profile():
    user_id = session.get("user_id")
    if not user_id:
        flash("Please log in to view your profile.", "error")
        return redirect(url_for("auth.login"))

    user = db.session.get(User, user_id)
    if not user:
        session.clear()
        flash("Session expired. Please log in again.", "error")
        return redirect(url_for("auth.login"))

    return render_template("profile.html", user=user)


@auth.route("/logout/")
def logout():
    session.clear()
    flash("You have been logged out.", "success")
    return redirect(url_for("auth.login"))

