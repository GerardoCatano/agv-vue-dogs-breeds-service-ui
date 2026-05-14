<template>
  <div class="dog-list-container">
    <div v-if="loading" class="loading-state">
      <div class="spinner"></div>
      <p>Loading breeds...</p>
    </div>
    
    <div v-else-if="breeds.length === 0" class="empty-state glass">
      <p>No dog breeds found.</p>
    </div>
    
    <div v-else class="dog-grid">
      <DogCard 
        v-for="breed in breeds" 
        :key="breed.id" 
        :breed="breed" 
        @edit="$emit('edit', breed)"
        @delete="$emit('delete', breed.id)"
      />
    </div>
  </div>
</template>

<script setup>
import DogCard from './DogCard.vue';

defineProps({
  breeds: {
    type: Array,
    required: true
  },
  loading: {
    type: Boolean,
    default: false
  }
});

defineEmits(['edit', 'delete']);
</script>

<style scoped>
.dog-list-container {
  width: 100%;
}

.dog-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 24px;
}

.loading-state, .empty-state {
  text-align: center;
  padding: 60px 20px;
  color: var(--text-secondary);
}

.empty-state {
  max-width: 500px;
  margin: 0 auto;
}

.spinner {
  width: 40px;
  height: 40px;
  border: 4px solid rgba(255, 255, 255, 0.1);
  border-left-color: var(--accent-color);
  border-radius: 50%;
  animation: spin 1s linear infinite;
  margin: 0 auto 16px;
}

@keyframes spin {
  to { transform: rotate(360deg); }
}
</style>
