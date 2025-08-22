import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/components/ui/use-toast';
import { Factory, Recycle, HeartHandshake as Handshake, Send, Building } from 'lucide-react';

const industryTypes = [
  { value: 'reciclagem_plastico', label: 'Reciclagem de Plástico' },
  { value: 'reciclagem_metal', label: 'Reciclagem de Metal' },
  { value: 'reciclagem_vidro', label: 'Reciclagem de Vidro' },
  { value: 'reciclagem_papel', label: 'Reciclagem de Papel/Papelão' },
  { value: 'compostagem', label: 'Compostagem Industrial' },
  { value: 'energia_residuos', label: 'Geração de Energia a partir de Resíduos' },
  { value: 'artesanato_upcycling', label: 'Artesanato/Upcycling em Larga Escala' },
  { value: 'outro', label: 'Outro Tipo de Processamento' },
];

const IndustryConnectSection = () => {
  const { toast } = useToast();
  const [companyName, setCompanyName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [industryType, setIndustryType] = useState('');
  const [materialsOfInterest, setMaterialsOfInterest] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!companyName || !contactPerson || !email || !industryType) {
      toast({
        title: "Campos Obrigatórios",
        description: "Por favor, preencha Nome da Empresa, Contato, Email e Tipo de Indústria.",
        variant: "destructive",
      });
      return;
    }

    const formData = {
      companyName,
      contactPerson,
      email,
      phone,
      industryType,
      materialsOfInterest,
      message,
      timestamp: new Date().toISOString(),
    };

    console.log("Dados de Cadastro da Indústria:", formData);
    localStorage.setItem(`industry_registration_${Date.now()}`, JSON.stringify(formData));

    toast({
      title: "Cadastro Enviado!",
      description: "Obrigado pelo seu interesse! Entraremos em contato em breve para discutir como sua indústria pode se beneficiar dos resíduos coletados.",
    });

    setCompanyName('');
    setContactPerson('');
    setEmail('');
    setPhone('');
    setIndustryType('');
    setMaterialsOfInterest('');
    setMessage('');
  };

  return (
    <section id="industry-connect" className="section-padding bg-background dark:bg-slate-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Para <span className="gradient-text-green-yellow">Indústrias</span>: Transforme Resíduos em Recursos
          </h2>
          <p className="text-lg text-foreground/80 dark:text-slate-300 max-w-3xl mx-auto">
            Sua indústria busca matéria-prima secundária? Cadastre-se para ter acesso aos resíduos coletados e catalogados pela nossa comunidade. Juntos, podemos fechar o ciclo da economia circular.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="space-y-8"
          >
            <div>
              <img  
                alt="Linha de produção em uma fábrica de reciclagem moderna, mostrando esteiras transportadoras com materiais separados." 
                className="rounded-lg shadow-xl w-full h-auto object-cover max-h-[400px]" 
                src="https://images.unsplash.com/photo-1588600294131-96565040ba9a?q=80&w=1000&auto=format&fit=crop" 
              />
            </div>
            <h3 className="text-2xl font-semibold text-foreground dark:text-white">Benefícios para sua Indústria:</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <Recycle className="h-8 w-8 text-primary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Fonte Sustentável de Matéria-Prima</h4>
                  <p className="text-foreground/70 dark:text-slate-400">Acesse um fluxo contínuo de materiais recicláveis e reutilizáveis, contribuindo para a economia circular.</p>
                </div>
              </li>
              <li className="flex items-start">
                <Handshake className="h-8 w-8 text-secondary mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Fortaleça sua Imagem ESG</h4>
                  <p className="text-foreground/70 dark:text-slate-400">Demonstre compromisso com a sustentabilidade e responsabilidade social ao integrar resíduos da comunidade em seus processos.</p>
                </div>
              </li>
              <li className="flex items-start">
                <Building className="h-8 w-8 text-accent mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-semibold text-lg">Parceria com a Comunidade</h4>
                  <p className="text-foreground/70 dark:text-slate-400">Conecte-se diretamente com iniciativas locais de coleta e limpeza, apoiando o desenvolvimento sustentável.</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.7 }}
            className="bg-slate-50 dark:bg-slate-800 p-6 sm:p-8 rounded-xl card-shadow"
          >
            <h3 className="text-2xl font-semibold text-center mb-6 text-foreground dark:text-white">Cadastre sua Indústria</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="companyName" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Nome da Empresa (Obrigatório)</label>
                <Input id="companyName" value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Sua Razão Social ou Nome Fantasia" className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="contactPerson" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Pessoa de Contato (Obrigatório)</label>
                <Input id="contactPerson" value={contactPerson} onChange={(e) => setContactPerson(e.target.value)} placeholder="Nome do responsável" className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Email (Obrigatório)</label>
                <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="seu@email.com" className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Telefone (Opcional)</label>
                <Input id="phone" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="(XX) XXXXX-XXXX" className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="industryType" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Tipo de Indústria (Obrigatório)</label>
                <Select onValueChange={setIndustryType} value={industryType}>
                  <SelectTrigger className="w-full bg-white dark:bg-slate-700">
                    <SelectValue placeholder="Selecione o tipo de indústria..." />
                  </SelectTrigger>
                  <SelectContent>
                    {industryTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label htmlFor="materialsOfInterest" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Materiais de Interesse (Opcional)</label>
                <Textarea id="materialsOfInterest" value={materialsOfInterest} onChange={(e) => setMaterialsOfInterest(e.target.value)} rows={2} placeholder="Ex: PET, PEAD, Alumínio, Vidro âmbar, etc." className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground dark:text-slate-200 mb-1">Mensagem Adicional (Opcional)</label>
                <Textarea id="message" value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Alguma informação adicional que queira compartilhar?" className="bg-white dark:bg-slate-700" />
              </div>
              <div>
                <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-secondary to-yellow-600 hover:opacity-90 transition-opacity text-secondary-foreground shadow-lg hover-lift">
                  Enviar Cadastro <Send className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default IndustryConnectSection;