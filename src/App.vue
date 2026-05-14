<template>
  <div class="app-container">
    <header class="app-header glass animate-fade-in">
      <div class="header-content">
        <h1>🐶 Dog Breeds Explorer</h1>
        <p>Manage and discover dog breeds from around the world.</p>
      </div>
      <button class="btn btn-primary" @click="openCreateModal">
        + Add Breed
      </button>
    </header>

    <main class="app-main">
      <div class="controls glass animate-fade-in" style="animation-delay: 0.1s">
        <input 
          v-model="searchQuery" 
          @input="handleSearch"
          type="text" 
          class="input-glass search-input" 
          placeholder="Search breeds by name, temperament, or description..." 
        />
        <select v-model="sizeFilter" @change="handleFilter" class="input-glass filter-select">
          <option value="">All Sizes</option>
          <option value="SMALL">Small</option>
          <option value="MEDIUM">Medium</option>
          <option value="LARGE">Large</option>
          <option value="GIANT">Giant</option>
        </select>
      </div>

      <DogList 
        :breeds="breeds" 
        :loading="loading" 
        @edit="openEditModal" 
        @delete="handleDelete" 
        class="animate-fade-in" 
        style="animation-delay: 0.2s"
      />
    </main>

    <DogFormModal 
      v-if="isModalOpen" 
      :breed="selectedBreed" 
      @close="closeModal" 
      @save="handleSave" 
    />
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import api from './services/api';
import DogList from './components/DogList.vue';
import DogFormModal from './components/DogFormModal.vue';

const breeds = ref([]);
const loading = ref(false);
const searchQuery = ref('');
const sizeFilter = ref('');

const isModalOpen = ref(false);
const selectedBreed = ref(null);

let searchTimeout = null;

const fetchBreeds = async () => {
  loading.value = true;
  try {
    const response = await api.getAllBreeds();
    breeds.value = response.data;
  } catch (error) {
    console.error('Error fetching breeds:', error);
  } finally {
    loading.value = false;
  }
};

const handleSearch = () => {
  clearTimeout(searchTimeout);
  searchTimeout = setTimeout(async () => {
    loading.value = true;
    try {
      if (searchQuery.value.trim() !== '') {
        const response = await api.searchBreeds(searchQuery.value);
        breeds.value = response.data;
      } else {
        await handleFilter(); // Reset to current filter if search is empty
      }
    } catch (error) {
      console.error('Error searching breeds:', error);
    } finally {
      loading.value = false;
    }
  }, 300);
};

const handleFilter = async () => {
  if (searchQuery.value.trim() !== '') {
    searchQuery.value = ''; // Clear search when filtering by size
  }
  
  loading.value = true;
  try {
    if (sizeFilter.value !== '') {
      const response = await api.getBreedsBySize(sizeFilter.value);
      breeds.value = response.data;
    } else {
      await fetchBreeds();
    }
  } catch (error) {
    console.error('Error filtering breeds:', error);
  } finally {
    loading.value = false;
  }
};

const openCreateModal = () => {
  selectedBreed.value = null;
  isModalOpen.value = true;
};

const openEditModal = (breed) => {
  selectedBreed.value = breed;
  isModalOpen.value = true;
};

const closeModal = () => {
  isModalOpen.value = false;
  selectedBreed.value = null;
};

const handleSave = async (breedData) => {
  try {
    if (selectedBreed.value) {
      await api.updateBreed(selectedBreed.value.id, breedData);
    } else {
      await api.createBreed(breedData);
    }
    closeModal();
    // Refresh the current view based on active filters
    if (searchQuery.value) {
      handleSearch();
    } else if (sizeFilter.value) {
      handleFilter();
    } else {
      fetchBreeds();
    }
  } catch (error) {
    console.error('Error saving breed:', error);
    alert('An error occurred while saving the breed.');
  }
};

const handleDelete = async (id) => {
  if (confirm('Are you sure you want to delete this breed?')) {
    try {
      await api.deleteBreed(id);
      breeds.value = breeds.value.filter(b => b.id !== id);
    } catch (error) {
      console.error('Error deleting breed:', error);
      alert('An error occurred while deleting the breed.');
    }
  }
};

onMounted(() => {
  fetchBreeds();
});
</script>

<style scoped>
.app-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 40px 20px;
}

.app-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 30px 40px;
  margin-bottom: 30px;
}

.header-content h1 {
  font-size: 2rem;
  margin-bottom: 8px;
  background: linear-gradient(90deg, #f8fafc, #8b5cf6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.header-content p {
  color: var(--text-secondary);
}

.controls {
  display: flex;
  gap: 16px;
  padding: 20px;
  margin-bottom: 30px;
}

.search-input {
  flex: 3;
}

.filter-select {
  flex: 1;
}

@media (max-width: 768px) {
  .app-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 20px;
  }
  
  .controls {
    flex-direction: column;
  }
}
</style>
