from flask_sqlalchemy import SQLAlchemy

# Instanciar db aqui para evitar importação circular
db = SQLAlchemy()

class User(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(120), unique=True, nullable=False)
    password = db.Column(db.String(120), nullable=False)

class Residue(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    type = db.Column(db.String(120), nullable=False)
    description = db.Column(db.String(500), nullable=True)
    quantity = db.Column(db.Float, nullable=False)

class IndustryPartner(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    contact_email = db.Column(db.String(120), nullable=False)

class EnvironmentalGroup(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    group_name = db.Column(db.String(120), nullable=False)
    description = db.Column(db.String(500), nullable=True)