import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_BACKEND_URL || 'http://localhost:8001';

export const generateScriptsWithAI = async (formData) => {
  try {
    const response = await axios.post(`${API_BASE_URL}/api/generate-scripts`, formData, {
      headers: {
        'Content-Type': 'application/json',
      },
    });
    return response.data.scripts;
  } catch (error) {
    console.error('Error generating scripts:', error);
    throw error;
  }
};
