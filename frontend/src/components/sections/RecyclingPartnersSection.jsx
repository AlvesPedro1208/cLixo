import React from 'react';
import { motion } from 'framer-motion';
import { Recycle, MapPin, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/components/ui/use-toast';

const recyclingPartners = [
  {
    name: 'Recicla Tudo SP',
    city: 'São Paulo, SP',
    materials: 'Plásticos (PET, PEAD), Papel, Vidro, Metais.',
    logo: <Recycle className="h-10 w-10 text-primary" />,
  },
  {
    name: 'Rio Ciclo Verde',
    city: 'Rio de Janeiro, RJ',
    materials: 'Orgânicos (Compostagem), Eletrônicos, Pneus.',
    logo: <Recycle className="h-10 w-10 text-green-600" />,
  },
  {
    name: 'BH Sustentável',
    city: 'Belo Horizonte, MG',
    materials: 'Vidro, Entulho de construção civil, Óleo de cozinha.',
    logo: <Recycle className="h-10 w-10 text-yellow-500" />,
  },
  {
    name: 'Ecorecicla POA',
    city: 'Porto Alegre, RS',
    materials: 'Todos os tipos de plásticos, incluindo isopor.',
    logo: <Recycle className="h-10 w-10 text-blue-500" />,
  },
   {
    name: 'Bahia Recicla',
    city: 'Salvador, BA',
    materials: 'Papelão, Alumínio (latas), Plásticos em geral.',
    logo: <Recycle className="h-10 w-10 text-orange-500" />,
  },
  {
    name: 'Amazônia Circular',
    city: 'Manaus, AM',
    materials: 'Coleta e reciclagem de resíduos de rios, com foco em plásticos.',
    logo: <Recycle className="h-10 w-10 text-emerald-500" />,
  }
];

const RecyclingPartnersSection = () => {
  const { toast } = useToast();

  const handleBecomePartner = () => {
    toast({
      title: "🚧 Funcionalidade em construção!",
      description: "O cadastro de parceiros será liberado em breve. Fique de olho!",
    });
  };

  return (
    <section id="recycling-partners" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Parceiros de <span className="gradient-text-green-yellow">Reciclagem</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            Encontre empresas comprometidas com o ciclo completo da reciclagem. Garantimos que 100% dos resíduos enviados a estes parceiros serão reciclados e retornarão à cadeia produtiva.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recyclingPartners.map((partner, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background dark:bg-slate-800/50 p-6 rounded-xl card-shadow hover-lift flex flex-col border-t-4 border-primary"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-foreground dark:text-white">{partner.name}</h3>
                  <div className="flex items-center text-sm text-foreground/70 dark:text-slate-400 mt-1">
                    <MapPin className="h-4 w-4 mr-2 flex-shrink-0" />
                    <span>{partner.city}</span>
                  </div>
                </div>
                <div className="p-3 bg-primary/10 rounded-full">
                  {partner.logo}
                </div>
              </div>
              
              <div className="flex-grow mb-4">
                <p className="text-sm font-semibold text-foreground/90 dark:text-slate-200">Principais Materiais:</p>
                <p className="text-sm text-foreground/70 dark:text-slate-400">{partner.materials}</p>
              </div>

              <div className="mt-auto pt-4 border-t border-border/50">
                <div className="flex items-center justify-center p-2 rounded-md bg-green-100 dark:bg-green-900/40 text-green-700 dark:text-green-300">
                  <ShieldCheck className="h-5 w-5 mr-2" />
                  <span className="font-semibold text-sm">Destino 100% Garantido</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-16 text-center bg-background dark:bg-slate-800/50 p-8 rounded-lg card-shadow"
        >
          <h3 className="text-2xl font-bold mb-4">Sua empresa quer ser um parceiro cLixô?</h3>
          <p className="text-foreground/80 dark:text-slate-300 max-w-xl mx-auto mb-6">
            Se sua empresa de reciclagem tem um processo transparente e garantido, junte-se a nós! Apareça para uma comunidade engajada e ajude a fechar o ciclo da sustentabilidade.
          </p>
          <Button 
            size="lg" 
            className="bg-gradient-to-r from-primary to-green-600 hover:opacity-90 transition-opacity text-primary-foreground shadow-lg hover-lift"
            onClick={handleBecomePartner}
          >
            Tornar-se um Parceiro
          </Button>
        </motion.div>
      </div>
    </section>
  );
};

export default RecyclingPartnersSection;