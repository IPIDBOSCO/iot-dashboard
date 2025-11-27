<script setup lang="ts">
import Toolbar from 'primevue/toolbar';
import Avatar from 'primevue/avatar';
import Menu from 'primevue/menu';
import Card from 'primevue/card';

import ToggleTheme from './components/ToggleTheme.vue';
import MyChart, { type Data } from './components/ChartBar.vue';

import type { MenuItem } from 'primevue/menuitem';

import { ref } from 'vue';
import { label } from '@primeuix/themes/aura/metergroup';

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

const title = 'My App Title';

inputValue.value = '';

const toggleMenu = (event: Event) => {
  // @ts-ignore
  menu.value?.toggle(event);
}

const dataValues: Data[] = [
  {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    values: [40, 20, 12, 39, 10, 40, 39]
  },
  {
    labels: ['Green', 'Blue', 'Yellow', 'Purple', 'Orange'],
    values: [12, 19, 3, 5, 2]
  },
  {
    labels: ['Cat', 'Dog', 'Bird', 'Fish'],
    values: [5, 10, 3, 8]
  },
  {
    labels: ['Ana', 'Luis', 'Carlos', 'Marta'],
    values: [7, 14, 21, 28]
  }
]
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
        <MyChart :title="'Gráfica 1'" :data="dataValues[0]" />
      </template>
    </Card>
    <Card>
      <template #title>
        Chart
      </template>
      <template #content>
        <MyChart :title="'Gráfica 2'" :data="dataValues[1]" />
      </template>
    </Card>
    <Card>
      <template #title>
        Chart
      </template>
      <template #content>
        <MyChart title="Esto es un texto" :data="dataValues[2]" />
      </template>
    </Card>
    <Card>
      <template #title>
        Chart
      </template>
      <template #content>
        <MyChart :title="title" :data="dataValues[3]" />
      </template>
    </Card>
  </div>
  {{ inputValue }}
</template>

<style>
.main-content {
  padding: 2rem;

}
</style>
