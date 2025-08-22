from app import create_app, db
from app.models import User, Residue, IndustryPartner, EnvironmentalGroup

def init_db():
    app = create_app()
    
    with app.app_context():
        # Cria todas as tabelas
        db.create_all()
        
        # Verifica se já existem dados
        if User.query.count() == 0:
            # Adiciona usuários de exemplo
            user1 = User(name='Admin', email='admin@clixo.com.br', password='admin123')
            user2 = User(name='Usuário Teste', email='teste@clixo.com.br', password='teste123')
            
            # Adiciona resíduos de exemplo
            residue1 = Residue(type='Plástico', description='Garrafas PET', quantity=10.5)
            residue2 = Residue(type='Papel', description='Caixas de papelão', quantity=5.2)
            residue3 = Residue(type='Metal', description='Latas de alumínio', quantity=3.7)
            
            # Adiciona parceiros da indústria de exemplo
            partner1 = IndustryPartner(name='Empresa Recicla Tudo', contact_email='contato@reciclagem.com')
            partner2 = IndustryPartner(name='EcoIndústria', contact_email='eco@industria.com')
            
            # Adiciona grupos ambientais de exemplo
            group1 = EnvironmentalGroup(group_name='Amigos da Natureza', description='Grupo focado em preservação ambiental')
            group2 = EnvironmentalGroup(group_name='Reciclagem Consciente', description='Grupo de educação sobre reciclagem')
            
            # Adiciona todos os objetos ao banco de dados
            db.session.add_all([user1, user2, residue1, residue2, residue3, partner1, partner2, group1, group2])
            db.session.commit()
            
            print('Banco de dados inicializado com dados de exemplo!')
        else:
            print('O banco de dados já contém dados. Nenhum dado de exemplo foi adicionado.')

if __name__ == '__main__':
    init_db()