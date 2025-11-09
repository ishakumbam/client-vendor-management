import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3001/api/v1',
  headers: { 'Content-Type': 'application/json' },
});

export interface Entity {
  id: string;
  type: string;
  legalName: string;
  riskTier: string;
  status: string;
  email?: string;
}

export const entitiesApi = {
  getAll: () => api.get('/entities').then(res => res.data.data || []),
  create: (data: any) => api.post('/entities', data).then(res => res.data.data),
};

export default api;
