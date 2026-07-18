<script setup lang="ts">
import { glossary } from '../data/glossary'
</script>

<template>
  <DetailDrawer label="قاموس المصطلحات" title="قاموس المصطلحات — 22 مصطلحًا">
    <table>
      <thead><tr><th>المصطلح</th><th>المقابل العربي</th><th>الشرح</th></tr></thead>
      <tbody>
        <tr v-for="term in glossary" :key="term.id">
          <td><bdi dir="ltr">{{ term.en }}</bdi></td>
          <td><strong>{{ term.ar }}</strong></td>
          <td>{{ term.explanation }}</td>
        </tr>
      </tbody>
    </table>
  </DetailDrawer>
</template>
