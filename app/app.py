from flask import Flask,render_template,url_for
app = Flask(__name__)

#routing
@app.route("/")
@app.route("/index/")
def index():
    return render_template("index.html")
@app.route("/gallery/")
def gallery():
    return render_template("gallery.html")
@app.route("/events/")
def events():
    return render_template("events.html")
@app.route("/about/")
def about():
    return render_template("about.html")
@app.route('/upload/')
def upload():
    return render_template("upload.html")
app.run()