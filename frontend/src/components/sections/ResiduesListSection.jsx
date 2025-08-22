// src/components/sections/ResiduesListSection.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Trash2, MapPin, Calendar, User } from 'lucide-react';
import { useResidues } from '@/hooks/useResidues';
import { useTranslation } from 'react-i18next';

const ResiduesListSection = () => {
  const { t } = useTranslation();
  const { residues, loading, deleteResidue } = useResidues();

  if (loading) {
    return (
      <section className="section-padding bg-slate-50 dark:bg-slate-800">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            <p className="mt-4 text-foreground/70">Carregando resíduos...</p>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="residues-list" className="section-padding bg-slate-50 dark:bg-slate-800">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Resíduos <span className="gradient-text-green-yellow">Cadastrados</span>
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-2xl mx-auto">
            Veja todos os resíduos que foram reportados pela comunidade
          </p>
        </motion.div>

        {residues.length === 0 ? (
          <div className="text-center py-12">
            <Trash2 className="h-16 w-16 text-gray-400 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">
              Nenhum resíduo cadastrado ainda
            </h3>
            <p className="text-gray-500">
              Seja o primeiro a reportar um resíduo em sua comunidade!
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {residues.map((residue, index) => (
              <motion.div
                key={residue.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <Card className="hover-lift card-shadow">
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="text-lg font-semibold">
                        {residue.type || 'Tipo não especificado'}
                      </span>
                      <Button
                        variant="outline"
                        size="icon"
                        onClick={() => deleteResidue(residue.id)}
                        className="text-destructive hover:bg-destructive/10"
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex items-start space-x-2">
                      <User className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground/80">
                          Reportado por:
                        </p>
                        <p className="text-sm text-foreground/60">
                          {/* Extrair nome do reporter da description */}
                          {residue.description?.includes('Reportado por:') 
                            ? residue.description.split('Reportado por:')[1]?.trim() || 'Anônimo'
                            : 'Anônimo'
                          }
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <MapPin className="h-4 w-4 text-secondary mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground/80">
                          Localização:
                        </p>
                        <p className="text-sm text-foreground/60">
                          {/* Extrair localização da description */}
                          {residue.description?.includes('Local:') 
                            ? residue.description.split('Local:')[1]?.split('-')[0]?.trim() || 'Não informado'
                            : 'Não informado'
                          }
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Trash2 className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground/80">
                          Descrição:
                        </p>
                        <p className="text-sm text-foreground/60">
                          {residue.description?.split('-')[0]?.trim() || 'Sem descrição'}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start space-x-2">
                      <Calendar className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                      <div>
                        <p className="text-sm font-medium text-foreground/80">
                          Quantidade:
                        </p>
                        <p className="text-sm text-foreground/60">
                          {residue.quantity || 1} unidade(s)
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-12 text-center"
        >
          <p className="text-foreground/70 mb-4">
            Total de resíduos cadastrados: <span className="font-bold text-primary">{residues.length}</span>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default ResiduesListSection;