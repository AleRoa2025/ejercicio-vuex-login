import api from '@/api/api';

export default {
  namespaced: true,
  state: {
    items: [],
    loading: false,
    error: null
  },
  mutations: {
    setItems(state, items) {
      state.items = items;
      state.loading = false;
      state.error = null;
    },
    setLoading(state, status) {
      state.loading = status;
    },
    setError(state, error) {
      state.error = error;
      state.loading = false;
    }
  },
  actions: {
    async cargar({ commit }) {
      commit('setLoading', true);
      commit('setError', null);
      try {
        const response = await api.get('/frameworks');
        commit('setItems', response.data);
      } catch {
        commit('setError', 'Error al conectar con la API.');
      }
    }
  }
};