const API_BASE_URL = 'http://localhost:3000/api';

class ApiService {
  async request(endpoint, options = {}) {
    const url = `${API_BASE_URL}${endpoint}`;
    const config = {
      headers: {
        'Content-Type': 'application/json',
      },
      ...options,
    };

    try {
      const response = await fetch(url, config);
      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.message || 'Erreur API');
      }
      
      return data;
    } catch (error) {
      console.error('Erreur API:', error);
      throw error;
    }
  }

  async getLiens() { return this.request('/liens'); }
  async getLien(id) { return this.request(`/liens/${id}`); }
  async createLien(data) {
    return this.request('/liens', { method: 'POST', body: JSON.stringify(data) });
  }
  async updateLien(id, data) {
    return this.request(`/liens/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }
  async deleteLien(id) { return this.request(`/liens/${id}`, { method: 'DELETE' }); }

  async getLogiciels() { return this.request('/logiciels'); }
  async getLogiciel(id) { return this.request(`/logiciels/${id}`); }
  async createLogiciel(data) {
    return this.request('/logiciels', { method: 'POST', body: JSON.stringify(data) });
  }
  async updateLogiciel(id, data) {
    return this.request(`/logiciels/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }
  async deleteLogiciel(id) { return this.request(`/logiciels/${id}`, { method: 'DELETE' }); }

  async getProfs() { return this.request('/profs'); }
  async getProf(id) { return this.request(`/profs/${id}`); }
  async createProf(data) {
    return this.request('/profs', { method: 'POST', body: JSON.stringify(data) });
  }
  async updateProf(id, data) {
    return this.request(`/profs/${id}`, { method: 'PUT', body: JSON.stringify(data) });
  }
  async deleteProf(id) { return this.request(`/profs/${id}`, { method: 'DELETE' }); }
}

export default new ApiService();
