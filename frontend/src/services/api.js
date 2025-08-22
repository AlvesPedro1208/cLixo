// src/services/api.js
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://127.0.0.1:5000';

class ApiService {
  constructor() {
    this.baseURL = `${API_BASE_URL}/api`;
  }

  // Método genérico para fazer requests
  async request(endpoint, options = {}) {
    const url = `${this.baseURL}${endpoint}`;
    
    const config = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      return await response.json();
    } catch (error) {
      console.error('API request failed:', error);
      throw error;
    }
  }

  // RESIDUES - Métodos para gerenciar resíduos
  async getResidues() {
    return this.request('/residues');
  }

  async getResidue(id) {
    return this.request(`/residues/${id}`);
  }

  async createResidue(data) {
    return this.request('/residues', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }

  async updateResidue(id, data) {
    return this.request(`/residues/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  }

  async deleteResidue(id) {
    return this.request(`/residues/${id}`, {
      method: 'DELETE',
    });
  }

  // USERS - Métodos para usuários
  async registerUser(userData) {
    return this.request('/user/register', {
      method: 'POST',
      body: JSON.stringify(userData),
    });
  }

  // REPORTS - Método para relatórios
  async getReport() {
    return this.request('/report');
  }

  // Método alternativo para criar resíduo (compatível com a rota /api/residue/register)
  async registerResidue(data) {
    return this.request('/residue/register', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  }
}

// Exporta uma instância única do serviço
export const apiService = new ApiService();

// Exporta a classe para casos onde precise de múltiplas instâncias
export default ApiService;