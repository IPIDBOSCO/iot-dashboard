<script setup lang="ts">
import Chart from 'chart.js/auto';
import { onMounted, ref } from 'vue';

export interface Data {
  labels: string[];
  values: number[];
}

interface Props {
  title: string;
  data?: Data;
}


const props = withDefaults(defineProps<Props>(), {
  title: 'Default Chart Title',
  data: () => ({} as Data)
});

const myChart = ref<HTMLCanvasElement>();
// Es equivalente a:
// const myChart = document.getElementById('myChart') as HTMLCanvasElement;

onMounted(async () => {
  if (myChart.value) {
    new Chart(myChart.value, {
      type: 'bar',
      data: {
        labels: props.data.labels,
        datasets: [
          {
            label: props.title,
            backgroundColor: '#f87979',
            data: props.data.values
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        // animation: false
      }
    });
  }
})
</script>

<template>
  <div class="h-50">
    <canvas ref="myChart">
    </canvas>
  </div>
</template>