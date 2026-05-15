import { describe, it, expect, vi } from 'vitest'
import { mount } from '@vue/test-utils'
import App from './App.vue'

// Mock the API service
vi.mock('./services/api', () => ({
  default: {
    getAllBreeds: vi.fn(() => Promise.resolve({ data: [] })),
    searchBreeds: vi.fn(),
    getBreedsBySize: vi.fn(),
    createBreed: vi.fn(),
    updateBreed: vi.fn(),
    deleteBreed: vi.fn(),
  }
}))

describe('App.vue', () => {
  it('renders the header title', () => {
    const wrapper = mount(App)
    expect(wrapper.find('h1').text()).toContain('Dog Breeds Explorer')
  })

  it('renders the search input', () => {
    const wrapper = mount(App)
    expect(wrapper.find('input[type="text"]').exists()).toBe(true)
  })
})
