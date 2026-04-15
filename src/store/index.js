import { createStore } from 'vuex';
import auth from './modules/auth';
import frameworks from './modules/frameworks';

export default createStore({
  modules: {
    auth,
    frameworks
  },
 
  strict: import.meta.env.DEV
});