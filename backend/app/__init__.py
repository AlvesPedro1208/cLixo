from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_restful import Api
from flask_cors import CORS

# Inicializa as extensões
db = SQLAlchemy()
migrate = Migrate()
api = Api()
cors = CORS()

def create_app(config_class='app.config.Config'):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Inicializa as extensões com o app
    db.init_app(app)
    migrate.init_app(app, db)
    api.init_app(app)
    cors.init_app(app, resources={r"/api/*": {"origins": "*"}})
    
    # Importa os modelos para que o SQLAlchemy os reconheça
    from app.models import User, Residue, IndustryPartner, EnvironmentalGroup
    
    # Registra as rotas da API
    from app.routers import register_routes
    register_routes(api)
    
    return app