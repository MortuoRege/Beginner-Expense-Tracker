import axios from 'axios'

const API_URL = 'http://localhost:3001'

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const expenseAPI = {
  // Get all expenses with optional filters
  getExpenses: (category = '', search = '') => {
    const params = new URLSearchParams()
    if (category) params.append('category', category)
    if (search) params.append('search', search)
    return api.get(`/expenses?${params}`)
  },

  // Create new expense
  createExpense: (data) => api.post('/expenses', data),

  // Update expense
  updateExpense: (id, data) => api.put(`/expenses/${id}`, data),

  // Delete expense
  deleteExpense: (id) => api.delete(`/expenses/${id}`),

  // Get total stats
  getStats: () => api.get('/expenses/stats/total'),

  // Get category stats
  getCategoryStats: (category) => api.get(`/expenses/stats/category/${category}`),
}

export default api
