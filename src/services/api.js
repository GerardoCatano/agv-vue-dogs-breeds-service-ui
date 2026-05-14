import axios from 'axios';

const apiClient = axios.create({
  baseURL: '/api/v1/breeds',
  headers: {
    'Content-Type': 'application/json'
  }
});

export default {
  getAllBreeds() {
    return apiClient.get('');
  },
  getBreedsBySize(sizeCategory) {
    return apiClient.get(`/size/${sizeCategory}`);
  },
  searchBreeds(keyword) {
    return apiClient.get(`/search`, { params: { keyword } });
  },
  getBreedsByOrigin(origin) {
    return apiClient.get(`/origin/${origin}`);
  },
  getHypoallergenicBreeds(value) {
    return apiClient.get(`/hypoallergenic`, { params: { value } });
  },
  getBreed(id) {
    return apiClient.get(`/${id}`);
  },
  createBreed(data) {
    return apiClient.post('', data);
  },
  updateBreed(id, data) {
    return apiClient.put(`/${id}`, data);
  },
  deleteBreed(id) {
    return apiClient.delete(`/${id}`);
  }
};
