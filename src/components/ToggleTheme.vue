<script setup lang="ts">
import Button from 'primevue/button';
import { ref, onMounted } from 'vue';

type Theme = 'light' | 'dark';

const theme = ref<Theme>('light')

onMounted(() => {
  const savedTheme = localStorage.getItem('theme') as Theme | null;
  if (savedTheme) {
    theme.value = savedTheme;
    document.documentElement.classList.add(theme.value);
  }
});

const toggleTheme = () => {
  theme.value = theme.value === 'light' ? 'dark' : 'light';
  document.documentElement.classList.toggle('light');
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', theme.value);
};
</script>

<template>
  <Button :icon="theme == 'dark' ? 'pi pi-moon' : 'pi pi-sun'" aria-label="Save" @click="toggleTheme" />
</template>

<style></style>