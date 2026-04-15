<template>
  <div class="container">
    <header>
      <h2>Hola, {{ username }}</h2>
      <button class="logout" @click="handleLogout">Salir</button>
    </header>

    <section v-if="loading">Cargando frameworks...</section>
    <section v-else-if="error" class="error">{{ error }}</section>
    <section v-else>
      <h3>Frameworks disponibles:</h3>
      <ul>
        <li v-for="item in items" :key="item.id">
          {{ item.name || item.title || JSON.stringify(item) }}
        </li>
      </ul>
    </section>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useStore } from 'vuex';
import { useRouter } from 'vue-router';

const store = useStore();
const router = useRouter();

const username = computed(() => store.state.auth.username);
const items = computed(() => store.state.frameworks.items);
const loading = computed(() => store.state.frameworks.loading);
const error = computed(() => store.state.frameworks.error);

onMounted(() => {
  store.dispatch('frameworks/cargar');
});

const handleLogout = () => {
  store.dispatch('auth/doLogout');
  router.push('/login');
};
</script>

<style scoped>
.container { max-width: 600px; margin: 40px auto; padding: 20px; }
header { display: flex; justify-content: space-between; align-items: center; border-bottom: 2px solid #eee; padding-bottom: 15px; margin-bottom: 20px; }
.logout { padding: 8px 15px; background: #dc3545; color: white; border: none; border-radius: 4px; cursor: pointer; }
.error { color: red; background: #ffe6e6; padding: 10px; border-radius: 4px; }
ul { padding-left: 20px; line-height: 1.8; }
</style>