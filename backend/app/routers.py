from flask import request
from flask_restful import Resource
from app.models import db, User, Residue, IndustryPartner, EnvironmentalGroup

print("=== ROUTERS.PY CARREGADO ===")

# Exemplo de rota para cadastrar um usuário
class UserRegister(Resource):
    def post(self):
        data = request.get_json()
        name = data['name']
        email = data['email']
        password = data['password']

        user = User(name=name, email=email, password=password)
        db.session.add(user)
        db.session.commit()

        return {"message": "User created successfully!"}

# CRUD completo para Resíduos
class ResidueList(Resource):
    def get(self):
        """Lista todos os resíduos"""
        print("=== GET /api/residues chamado ===")
        residues = Residue.query.all()
        result = []
        for residue in residues:
            result.append({
                'id': residue.id,
                'type': residue.type,
                'description': residue.description,
                'quantity': residue.quantity
            })
        return result
    
    def post(self):
        """Cria um novo resíduo"""
        print("=== POST /api/residues chamado ===")
        data = request.get_json()
        residue_type = data['type']
        description = data.get('description', '')
        quantity = data['quantity']

        residue = Residue(type=residue_type, description=description, quantity=quantity)
        db.session.add(residue)
        db.session.commit()

        return {
            "message": "Residue created successfully!",
            "residue": {
                "id": residue.id,
                "type": residue.type,
                "description": residue.description,
                "quantity": residue.quantity
            }
        }

class ResidueDetail(Resource):
    def get(self, residue_id):
        """Obtém um resíduo específico"""
        residue = Residue.query.get_or_404(residue_id)
        return {
            'id': residue.id,
            'type': residue.type,
            'description': residue.description,
            'quantity': residue.quantity
        }
    
    def put(self, residue_id):
        """Atualiza um resíduo específico"""
        residue = Residue.query.get_or_404(residue_id)
        data = request.get_json()
        
        residue.type = data.get('type', residue.type)
        residue.description = data.get('description', residue.description)
        residue.quantity = data.get('quantity', residue.quantity)
        
        db.session.commit()
        
        return {
            "message": "Residue updated successfully!",
            "residue": {
                "id": residue.id,
                "type": residue.type,
                "description": residue.description,
                "quantity": residue.quantity
            }
        }
    
    def delete(self, residue_id):
        """Deleta um resíduo específico"""
        residue = Residue.query.get_or_404(residue_id)
        db.session.delete(residue)
        db.session.commit()
        
        return {"message": "Residue deleted successfully!"}

# Exemplo de rota para cadastrar um resíduo (manter compatibilidade)
class ResidueRegister(Resource):
    def post(self):
        data = request.get_json()
        residue_type = data['type']
        description = data.get('description', '')
        quantity = data['quantity']

        residue = Residue(type=residue_type, description=description, quantity=quantity)
        db.session.add(residue)
        db.session.commit()

        return {"message": "Residue created successfully!"}

# Exemplo de rota para gerar relatórios
class ReportGenerate(Resource):
    def get(self):
        residues = Residue.query.all()
        report = [{"type": residue.type, "quantity": residue.quantity} for residue in residues]
        return {"report": report}

def register_routes(api):
    print("=== FUNÇÃO REGISTER_ROUTES CHAMADA ===")
    
    # Rotas existentes
    api.add_resource(UserRegister, '/api/user/register')
    print("✅ Rota UserRegister registrada")
    
    api.add_resource(ResidueRegister, '/api/residue/register')
    print("✅ Rota ResidueRegister registrada")
    
    api.add_resource(ReportGenerate, '/api/report')
    print("✅ Rota ReportGenerate registrada")
    
    # Novas rotas RESTful para resíduos
    api.add_resource(ResidueList, '/api/residues')
    print("✅ Rota ResidueList registrada em /api/residues")
    
    api.add_resource(ResidueDetail, '/api/residues/<int:residue_id>')
    print("✅ Rota ResidueDetail registrada")
    
    print("=== TODAS AS ROTAS REGISTRADAS! ===")

print("=== FIM DO ROUTERS.PY ===")