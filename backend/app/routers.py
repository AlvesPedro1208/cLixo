from flask import request, jsonify
from flask_restful import Resource
from app import db
from app.models import User, Residue, IndustryPartner, EnvironmentalGroup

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

        return jsonify({"message": "User created successfully!"})

# Exemplo de rota para cadastrar um resíduo
class ResidueRegister(Resource):
    def post(self):
        data = request.get_json()
        residue_type = data['type']
        description = data.get('description', '')
        quantity = data['quantity']

        residue = Residue(type=residue_type, description=description, quantity=quantity)
        db.session.add(residue)
        db.session.commit()

        return jsonify({"message": "Residue created successfully!"})

# Exemplo de rota para gerar relatórios (pode ser customizado conforme a necessidade)
class ReportGenerate(Resource):
    def get(self):
        # Exemplo simples de gerar um relatório de resíduos
        residues = Residue.query.all()
        report = [{"type": residue.type, "quantity": residue.quantity} for residue in residues]
        return jsonify({"report": report})

def register_routes(api):
    api.add_resource(UserRegister, '/api/user/register')
    api.add_resource(ResidueRegister, '/api/residue/register')
    api.add_resource(ReportGenerate, '/api/report')
