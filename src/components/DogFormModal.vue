<template>
  <div class="modal-overlay animate-fade-in" @click.self="$emit('close')">
    <div class="modal-container glass">
      <div class="modal-header">
        <h2>{{ isEditing ? 'Edit Breed' : 'Add New Breed' }}</h2>
        <button class="close-btn" @click="$emit('close')">&times;</button>
      </div>
      
      <form @submit.prevent="handleSubmit" class="modal-body">
        <div class="form-group">
          <label>Name *</label>
          <input v-model="formData.name" type="text" class="input-glass" required minlength="2" maxlength="100" placeholder="e.g. Golden Retriever" />
        </div>
        
        <div class="form-group">
          <label>Origin *</label>
          <input v-model="formData.origin" type="text" class="input-glass" required maxlength="100" placeholder="e.g. Scotland" />
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Size Category</label>
            <select v-model="formData.sizeCategory" class="input-glass">
              <option value="SMALL">Small</option>
              <option value="MEDIUM">Medium</option>
              <option value="LARGE">Large</option>
              <option value="GIANT">Giant</option>
            </select>
          </div>
          <div class="form-group">
            <label>Avg Weight (kg)</label>
            <input v-model.number="formData.averageWeightKg" type="number" step="0.1" class="input-glass" />
          </div>
        </div>

        <div class="form-row">
          <div class="form-group">
            <label>Life Expectancy Min (yrs)</label>
            <input v-model.number="formData.lifeExpectancyMin" type="number" class="input-glass" />
          </div>
          <div class="form-group">
            <label>Life Expectancy Max (yrs)</label>
            <input v-model.number="formData.lifeExpectancyMax" type="number" class="input-glass" />
          </div>
        </div>

        <div class="form-group">
          <label>Temperament</label>
          <input v-model="formData.temperament" type="text" class="input-glass" placeholder="e.g. Friendly, Intelligent" maxlength="200" />
        </div>

        <div class="form-group">
          <label>Description</label>
          <textarea v-model="formData.description" class="input-glass" rows="3" maxlength="500"></textarea>
        </div>

        <div class="form-group checkbox-group">
          <label>
            <input v-model="formData.hypoallergenic" type="checkbox" />
            Hypoallergenic
          </label>
        </div>

        <div class="modal-footer">
          <button type="button" class="btn btn-secondary" @click="$emit('close')">Cancel</button>
          <button type="submit" class="btn btn-primary">{{ isEditing ? 'Save Changes' : 'Create Breed' }}</button>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const props = defineProps({
  breed: {
    type: Object,
    default: null
  }
});

const emit = defineEmits(['close', 'save']);

const isEditing = ref(false);
const formData = ref({
  name: '',
  origin: '',
  sizeCategory: 'MEDIUM',
  averageWeightKg: null,
  lifeExpectancyMin: null,
  lifeExpectancyMax: null,
  temperament: '',
  description: '',
  hypoallergenic: false
});

onMounted(() => {
  if (props.breed) {
    isEditing.value = true;
    formData.value = { ...props.breed };
  }
});

const handleSubmit = () => {
  emit('save', formData.value);
};
</script>

<style scoped>
.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.6);
  backdrop-filter: blur(4px);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
}

.modal-container {
  background: rgba(15, 23, 42, 0.85);
  width: 100%;
  max-width: 600px;
  max-height: 90vh;
  display: flex;
  flex-direction: column;
}

.modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 24px;
  border-bottom: 1px solid var(--glass-border);
}

.modal-header h2 {
  margin: 0;
  font-size: 1.5rem;
  color: var(--accent-color);
}

.close-btn {
  background: none;
  border: none;
  color: var(--text-secondary);
  font-size: 1.5rem;
  cursor: pointer;
  transition: color 0.2s;
}

.close-btn:hover {
  color: var(--text-primary);
}

.modal-body {
  padding: 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.form-row {
  display: flex;
  gap: 16px;
}

.form-row .form-group {
  flex: 1;
}

label {
  font-size: 0.9rem;
  color: var(--text-secondary);
  font-weight: 500;
}

.checkbox-group label {
  display: flex;
  align-items: center;
  gap: 8px;
  color: var(--text-primary);
  cursor: pointer;
}

textarea.input-glass {
  resize: vertical;
}

.modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 12px;
  padding-top: 20px;
  border-top: 1px solid var(--glass-border);
  margin-top: 8px;
}
</style>
