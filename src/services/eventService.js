
import axios from 'axios';

const API_URL = 'https://tikora-backend.onrender.com/api/events';

// Public API instance
const eventApi = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Authentication headers
const getAuthHeader = () => {
  const token = localStorage.getItem('token');

  return {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };
};

// Fetch all public events
export const getAllEvents = async () => {
  try {
    const response = await eventApi.get('/');
    return response.data;
  } catch (error) {
    console.error(
      'Failed to fetch events:',
      error.response?.data || error.message
    );

    throw error;
  }
};

// Fetch organizer dashboard statistics
export const getOrganizerDashboardStats = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/organizer/stats`,
      getAuthHeader()
    );

    return response.data;
  } catch (error) {
    console.error(
      'Failed to fetch organizer statistics:',
      error.response?.data || error.message
    );

    throw error;
  }
};
