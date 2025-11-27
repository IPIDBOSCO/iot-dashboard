<script setup lang="ts">
import Chart from 'chart.js/auto';
import { onMounted, ref } from 'vue';

const myChart = ref<HTMLCanvasElement | null>(null);

onMounted(async () => {
  if (myChart.value) {
    new Chart(myChart.value, {
      type: 'bar',
      data: {
        labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
        datasets: [
          {
            label: 'My First dataset',
            backgroundColor: '#f87979',
            data: [40, 20, 12, 39, 10, 40, 39]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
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