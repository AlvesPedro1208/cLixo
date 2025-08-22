from flask import Flask
from flask_migrate import Migrate
from flask_restful import Api
from flask_cors import CORS

# Importa db dos modelos
from app.models import db

# Inicializa as extensões
migrate = Migrate()
cors = CORS()

def create_app(config_class='app.config.Config'):
    app = Flask(__name__)
    app.config.from_object(config_class)
    
    # Inicializa as extensões com o app (EXCETO a API)
    db.init_app(app)
    migrate.init_app(app, db)
    cors.init_app(app, resources={r"/api/*": {"origins": "*"}})
    
    # Importa os modelos para que o SQLAlchemy os reconheça
    from app.models import User, Residue, IndustryPartner, EnvironmentalGroup
    
    # CRIA A API DEPOIS DE CONFIGURAR O APP
    api = Api(app)
    
    # Registra as rotas da API
    try:
        print("=== TENTANDO REGISTRAR ROTAS ===")
        from app.routers import register_routes
        register_routes(api)
        print("✅ Rotas registradas com sucesso!")
        
    except Exception as e:
        print(f"❌ ERRO ao registrar rotas: {e}")
        import traceback
        traceback.print_exc()
    
    return app