// src/hooks/useResidues.js
import { useState, useEffect } from 'react';
import { apiService } from '@/services/api';
import { useToast } from '@/components/ui/use-toast';

export const useResidues = () => {
  const [residues, setResidues] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const { toast } = useToast();

  // Buscar todos os resíduos
  const fetchResidues = async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await apiService.getResidues();
      setResidues(data);
    } catch (err) {
      setError(err.message);
      toast({
        title: "Erro ao carregar resíduos",
        description: "Não foi possível carregar a lista de resíduos.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Criar novo resíduo
  const createResidue = async (residueData) => {
    setLoading(true);
    setError(null);
    try {
      // Mapear os dados do frontend para o formato esperado pela API
      const apiData = {
        type: residueData.locationType || 'Não especificado',
        description: `${residueData.description || 'Sem descrição'} - Local: ${residueData.locationDetails || 'Não informado'} - Coordenadas: ${residueData.gpsCoordinates || 'Não informado'} - Reportado por: ${residueData.reporterName || 'Anônimo'}`,
        quantity: 1.0, // Valor padrão, já que não coletamos quantidade no formulário atual
      };

      const newResidue = await apiService.createResidue(apiData);
      setResidues(prev => [...prev, newResidue]);
      
      toast({
        title: "Resíduo registrado com sucesso!",
        description: "O resíduo foi adicionado ao banco de dados.",
      });
      
      return newResidue;
    } catch (err) {
      setError(err.message);
      toast({
        title: "Erro ao registrar resíduo",
        description: "Não foi possível salvar o resíduo. Tente novamente.",
        variant: "destructive",
      });
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Deletar resíduo
  const deleteResidue = async (id) => {
    setLoading(true);
    setError(null);
    try {
      await apiService.deleteResidue(id);
      setResidues(prev => prev.filter(r => r.id !== id));
      
      toast({
        title: "Resíduo removido",
        description: "O resíduo foi removido com sucesso.",
      });
    } catch (err) {
      setError(err.message);
      toast({
        title: "Erro ao remover resíduo",
        description: "Não foi possível remover o resíduo.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  // Buscar resíduos ao montar o componente
  useEffect(() => {
    fetchResidues();
  }, []);

  return {
    residues,
    loading,
    error,
    createResidue,
    deleteResidue,
    refetch: fetchResidues,
  };
};