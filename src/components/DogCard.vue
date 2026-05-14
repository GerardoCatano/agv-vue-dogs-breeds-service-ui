<template>
  <div class="glass dog-card animate-fade-in">
    <div class="card-content">
      <div class="card-header">
        <h3>{{ breed.name }}</h3>
        <span class="badge">{{ breed.sizeCategory }}</span>
      </div>
      <p class="origin" v-if="breed.origin">🌍 {{ breed.origin }}</p>
      
      <div class="stats">
        <div class="stat">
          <span class="label">Life Expectancy</span>
          <span class="value">{{ breed.lifeExpectancyMin }} - {{ breed.lifeExpectancyMax }} yrs</span>
        </div>
        <div class="stat">
          <span class="label">Weight</span>
          <span class="value">{{ breed.averageWeightKg }} kg</span>
        </div>
      </div>

      <div class="tags">
        <span v-if="breed.hypoallergenic" class="badge hypo">Hypoallergenic</span>
      </div>

      <p class="temperament" v-if="breed.temperament">{{ breed.temperament }}</p>
      
      <p class="description" v-if="breed.description">{{ truncate(breed.description, 100) }}</p>
    </div>
    
    <div class="card-actions glass">
      <button class="btn btn-secondary" @click="$emit('edit', breed)">Edit</button>
      <button class="btn btn-danger" @click="$emit('delete', breed.id)">Delete</button>
    </div>
  </div>
</template>

<script setup>
defineProps({
  breed: {
    type: Object,
    required: true
  }
});

defineEmits(['edit', 'delete']);

const truncate = (text, length) => {
  if (text.length <= length) return text;
  return text.substring(0, length) + '...';
};
</script>

<style scoped>
.dog-card {
  display: flex;
  flex-direction: column;
  overflow: hidden;
  transition: transform 0.3s ease, box-shadow 0.3s ease;
  height: 100%;
}

.dog-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.4);
}

.card-content {
  padding: 20px;
  flex-grow: 1;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 8px;
}

.card-header h3 {
  margin: 0;
  font-size: 1.25rem;
  color: var(--accent-color);
}

.origin {
  font-size: 0.9rem;
  color: var(--text-secondary);
  margin-bottom: 15px;
}

.stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin-bottom: 15px;
  background: rgba(0,0,0,0.15);
  border-radius: 8px;
  padding: 10px;
}

.stat {
  display: flex;
  flex-direction: column;
}

.stat .label {
  font-size: 0.75rem;
  color: var(--text-secondary);
}

.stat .value {
  font-weight: 500;
  font-size: 0.9rem;
}

.tags {
  margin-bottom: 15px;
}

.badge.hypo {
  background: rgba(16, 185, 129, 0.2);
  color: #34d399;
  border: 1px solid rgba(16, 185, 129, 0.3);
}

.temperament {
  font-size: 0.85rem;
  font-style: italic;
  color: var(--text-secondary);
  margin-bottom: 10px;
}

.description {
  font-size: 0.9rem;
  color: var(--text-primary);
}

.card-actions {
  display: flex;
  gap: 10px;
  padding: 15px 20px;
  background: rgba(255,255,255,0.02);
  border-top: 1px solid var(--glass-border);
  border-radius: 0 0 16px 16px;
}

.card-actions .btn {
  flex: 1;
  font-size: 0.9rem;
  padding: 8px;
}
</style>
