export default {
  namespaced: true,
  state: {
    auth: false,
    username: '',
    loading: false,
    error: null
  },
  getters: {
    isAuthenticated: state => state.auth
  },
  mutations: {
    doLogin(state, username) {
      state.auth = true;
      state.username = username;
      state.loading = false;
      state.error = null;
    },
    doLogout(state) {
      state.auth = false;
      state.username = '';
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
    async doLogin({ commit }, { username, password }) {
      commit('setLoading', true);
      commit('setError', null);

   
      await new Promise(resolve => setTimeout(resolve, 600));

      if (username && password) {
        commit('doLogin', username);
      } else {
        commit('setError', 'Credenciales inválidas. Intente de nuevo.');
      }
    },
    doLogout({ commit }) {
      commit('doLogout');
    }
  }
};