<template>
  <div class="container">
    <h2>Iniciar Sesión</h2>
    <form @submit.prevent="handleLogin">
      <div>
        <label>Usuario:</label>
        <input v-model="form.username" type="text" required />
      </div>
      <div>
        <label>Contraseña:</label>
        <input v-model="form.password" type="password" required />
      </div>
      <button type="submit" :disabled="loading">
        {{ loading ? 'Cargando...' : 'Ingresar' }}
      </button>
      <p v-if="error" class="error">{{ error }}</p>
    </form>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

const form = ref({ username: '', password: '' });

const loading = computed(() => store.state.auth.loading);
const error = computed(() => store.state.auth.error);

const handleLogin = async () => {
  await store.dispatch('auth/doLogin', form.value);
 
  if (!store.state.auth.error) {
    router.push('/dashboard');
  }
};
</script>

<style scoped>
.container { max-width: 300px; margin: 80px auto; padding: 20px; text-align: center; border: 1px solid #ccc; border-radius: 8px; }
input { display: block; width: 100%; margin: 10px 0; padding: 8px; box-sizing: border-box; }
button { padding: 10px 15px; width: 100%; cursor: pointer; background: #007bff; color: white; border: none; border-radius: 4px; }
button:disabled { background: #ccc; }
.error { color: red; margin-top: 10px; font-size: 0.9em; }
</style>