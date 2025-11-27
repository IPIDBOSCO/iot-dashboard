<script setup lang="ts">
import Toolbar from 'primevue/toolbar';
import Avatar from 'primevue/avatar';
import Menu from 'primevue/menu';
import Card from 'primevue/card';

import ToggleTheme from './components/ToggleTheme.vue';
import MyChart from './components/Chart.vue';

import type { MenuItem } from 'primevue/menuitem';

import { ref } from 'vue';

const menu = ref<typeof Menu>();

const items = ref<MenuItem[]>([
  {
    label: 'Update',
    icon: 'pi pi-refresh',
    command: () => alert('Update clicked')
  },
  {
    label: 'Delete',
    icon: 'pi pi-times'
  },
  {
    label: 'Home',
    icon: 'pi pi-home'
  },
  {
    label: 'Logout',
    icon: 'pi pi-sign-out'
  }
])

const inputValue = ref<string>('');

inputValue.value = '';

const toggleMenu = (event: Event) => {
  // @ts-ignore
  menu.value?.toggle(event);
}
</script>

<template>
  <Toolbar>
    <template #start>
      <div class="text-2xl">My app</div>
    </template>

    <template #center>

    </template>

    <template #end>
      <div class="flex flex-row gap-2 items-center align-middle">
        <ToggleTheme />
        <Avatar label="P" class="mr-2" size="normal" shape="circle" @click="toggleMenu" aria-controls="app-menu" />
        <Menu ref="menu" :model="items" :popup="true" id="app-menu" />
      </div>
    </template>
  </Toolbar>
  <div class="main-content flex flex-wrap gap-2">
    <Card>
      <template #title>
        Card Title
      </template>
      <template #content>
        Card content
      </template>
    </Card>
    <Card>
      <template #title>
        Chart
      </template>
      <template #content>
        <MyChart />
      </template>
    </Card>
    <input v-model="inputValue" placeholder="Type something..." class="p-inputtext p-component" />
  </div>
  {{ inputValue }}
</template>

<style>
.main-content {
  padding: 2rem;

}
</style>
