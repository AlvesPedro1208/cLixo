from app import create_app
from app.models import db

# Criando a instância da aplicação usando a factory function
app = create_app()

@app.route('/')
def hello_world():
    return 'Hello, World!'

# DEBUG: Listar todas as rotas registradas
print("=== ROTAS REGISTRADAS ===")
for rule in app.url_map.iter_rules():
    print(f"{rule.rule} -> {rule.methods}")
print("========================")

# Verifica se o script está sendo executado diretamente
if __name__ == '__main__':
    with app.app_context():
        db.create_all()  # Cria as tabelas do banco de dados
    app.run(debug=True)