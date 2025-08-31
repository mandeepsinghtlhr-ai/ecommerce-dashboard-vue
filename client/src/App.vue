<template>
  <div style="font-family: sans-serif; padding: 20px">
    <h1>📊 E-Commerce Dashboard</h1>
    <button @click="load">Load Products</button>
    <div v-if="store.loading">Loading...</div>
    <ul>
      <li v-for="p in store.products" :key="p.id">
        {{ p.name }} - ₹{{ p.price }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { useProductStore } from "./store";
const store = useProductStore();
const load = () => store.fetchProducts();
</script>
