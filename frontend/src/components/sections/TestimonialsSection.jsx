import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';

const testimonials = [
  {
    quote: "Com o cLixô, nossa comunidade adotou a praia local. Catalogar os resíduos nos deu dados concretos para cobrar a prefeitura e ver melhorias reais. É incrível o poder da união!",
    name: 'Mariana Santos',
    role: 'Líder Comunitária - Praia Limpa POA',
    avatarDescription: 'Mulher sorridente de meia idade com cabelo castanho curto, em uma praia',
    rating: 5,
  },
  {
    quote: "Usamos o cLixô para mapear o lixo no parque do nosso bairro. As crianças da escola participaram e aprenderam muito. Agora temos um plano de ação e mais gente engajada!",
    name: 'Roberto Alves',
    role: 'Professor e Coordenador do Projeto Parque Vivo',
    avatarDescription: 'Homem negro com óculos e sorriso amigável, em um parque',
    rating: 5,
  },
  {
    quote: "Sempre me incomodei com o lixo nas trilhas que frequento. O cLixô me deu uma ferramenta para transformar essa indignação em algo produtivo. Já registrei dezenas de pontos!",
    name: 'Juliana Lima',
    role: 'Montanhista e Usuária do App',
    avatarDescription: 'Mulher jovem de cabelo preso, equipamento de trilha, sorrindo',
    rating: 4,
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="section-padding bg-background dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Vozes da <span className="gradient-text-green-yellow">Comunidade cLixô</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            Histórias reais de pessoas e grupos que estão usando o cLixô para cuidar dos seus locais e gerar impacto positivo.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="bg-slate-50 dark:bg-slate-800 p-8 rounded-xl card-shadow hover-lift flex flex-col"
            >
              <div className="flex mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
                {[...Array(5 - testimonial.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-gray-300 dark:text-gray-600" />
                ))}
              </div>
              <p className="text-foreground/70 dark:text-slate-400 italic leading-relaxed mb-6 flex-grow">
                "{testimonial.quote}"
              </p>
              <div className="flex items-center mt-auto">
                <div className="w-12 h-12 rounded-full overflow-hidden mr-4 bg-gray-200 dark:bg-gray-700 flex items-center justify-center">
                  <img  
                    alt={`Avatar de ${testimonial.name}`} 
                    className="w-full h-full object-cover" src="https://images.unsplash.com/photo-1603991414220-51b87b89a371" />
                </div>
                <div>
                  <p className="font-semibold text-foreground dark:text-white">{testimonial.name}</p>
                  <p className="text-sm text-foreground/60 dark:text-slate-500">{testimonial.role}</p>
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
          className="mt-16 text-center"
        >
          <img  
            alt="Colagem de fotos de diferentes grupos comunitários realizando ações de limpeza e catalogação de resíduos em praias e parques"
            className="max-w-2xl mx-auto rounded-lg shadow-lg" src="https://images.unsplash.com/photo-1699973968444-1def7e36a252" />
        </motion.div>
      </div>
    </section>
  );
};

export default TestimonialsSection;