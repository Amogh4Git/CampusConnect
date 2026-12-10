from app.extensions import db


class User(db.Model):
    """Registered campus user account."""

    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(80), nullable=False, index=True)
    email = db.Column(db.String(100), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)

    posts = db.relationship("Post", back_populates="uploader", cascade="all, delete-orphan")
    comments = db.relationship("Comment", back_populates="commenter", cascade="all, delete-orphan")

    def __repr__(self):
        return f"<User id={self.id} username={self.username!r}>"


class Post(db.Model):
    """Uploaded campus memory post referencing an image stored on disk."""

    __tablename__ = "posts"

    id = db.Column(db.Integer, primary_key=True)
    uploader_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    file_name = db.Column(db.String(255), nullable=False)
    caption = db.Column(db.Text, nullable=True)
    verified=db.Column(db.Boolean)
    anonymous=db.Column(db.Boolean)
    
    uploader = db.relationship("User", back_populates="posts")

    def __repr__(self):
        return f"<Post id={self.id} uploader_id={self.uploader_id} file_name={self.file_name!r}>"


class Comment(db.Model):
    """Text comment authored by a user."""

    __tablename__ = "comments"

    id = db.Column(db.Integer, primary_key=True)
    commenter_id = db.Column(db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True)
    text = db.Column(db.Text, nullable=False)

    commenter = db.relationship("User", back_populates="comments")

    def __repr__(self):
        return f"<Comment id={self.id} commenter_id={self.commenter_id}>"
