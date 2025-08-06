import axios from 'axios'

const apiClient = axios.create({
  baseURL: `http://localhost:3000`,
  withCredentials: false,
  headers: {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  },
})

export default {
  getEvents(perPage, page) {
    const response = apiClient.get(
      '/events?_page=' + page + '&_per_page=' + perPage
    )
    return response
  },
  getEventById(id) {
    return apiClient.get('/events/' + id.toString())
  },
  postEvent(event) {
    return apiClient.post('/events', event)
  },
}
