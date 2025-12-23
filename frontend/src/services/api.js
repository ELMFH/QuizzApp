/**
 * @module api
 * @description Comprehensive API service module for handling all network requests.
 * Uses axios for HTTP requests and handles authentication via JWT tokens.
 */

import axios from 'axios';

// ============================================================================
// CONFIGURATION
// ============================================================================

/**
 * Base URL for the API
 * @constant {string}
 */
const API_BASE_URL = 'http://localhost:8000/api';

/**
 * Axios instance with default configuration
 */
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  },
  timeout: 10000, // 10 seconds timeout
});

// ============================================================================
// INTERCEPTORS
// ============================================================================

/**
 * Request interceptor to add the authentication token to headers
 */
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

/**
 * Response interceptor to handle common errors (e.g., 401 Unauthorized)
 */
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response && error.response.status === 401) {
      // Clear token and redirect to login if session expires
      // Note: In a real app, you might want to trigger a global event or use a callback
      localStorage.removeItem('token');
      localStorage.removeItem('user_role');
      // window.location.href = '/login'; // Optional: Force redirect
    }
    return Promise.reject(error);
  }
);

// ============================================================================
// AUTHENTICATION API
// ============================================================================

export const auth = {
  /**
   * Login as a student
   * @param {string} studentId - The student's matricule ID
   * @param {string} password - The student's password
   * @returns {Promise<Object>} Response containing token and user data
   */
  loginStudent: async (studentId, password) => {
    try {
      const response = await api.post('/login/student', { studentId, password });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Login as a professor
   * @param {string} professorId - The professor's matricule ID
   * @param {string} password - The professor's password
   * @returns {Promise<Object>} Response containing token and user data
   */
  loginProfessor: async (professorId, password) => {
    try {
      const response = await api.post('/login/professor', { professorId, password });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Register a new student
   * @param {Object} userData - Student registration data
   * @returns {Promise<Object>} Created user data
   */
  registerStudent: async (userData) => {
    try {
      const response = await api.post('/register/student', userData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Register a new professor
   * @param {Object} userData - Professor registration data
   * @returns {Promise<Object>} Created professor data
   */
  registerProfessor: async (userData) => {
    try {
      const response = await api.post('/register/professor', userData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Get current authenticated user details
   * @returns {Promise<Object>} User details
   */
  me: async () => {
    try {
      const response = await api.get('/user');
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Logout the current user
   */
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user_role');
    localStorage.removeItem('user_data');
  }
};

// ============================================================================
// QUIZ API
// ============================================================================

export const quizzes = {
  /**
   * Get all quizzes (filtered by role automatically by backend)
   * @returns {Promise<Array>} List of quizzes
   */
  getAll: async () => {
    try {
      const response = await api.get('/quizzes');
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Get a specific quiz by ID
   * @param {number|string} id - Quiz ID
   * @returns {Promise<Object>} Quiz details with questions
   */
  getById: async (id) => {
    try {
      const response = await api.get(`/quizzes/${id}`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Create a new quiz (Professor only)
   * @param {Object} quizData - The quiz payload
   * @returns {Promise<Object>} Created quiz
   */
  create: async (quizData) => {
    try {
      const response = await api.post('/quizzes', quizData);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Update a quiz (Placeholder - backend support needed)
   * @param {number|string} id - Quiz ID
   * @param {Object} data - Data to update
   */
  update: async (id, data) => {
    try {
      const response = await api.put(`/quizzes/${id}`, data);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Delete a quiz (Placeholder - backend support needed)
   * @param {number|string} id - Quiz ID
   */
  delete: async (id) => {
    try {
      const response = await api.delete(`/quizzes/${id}`);
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }
};

// ============================================================================
// RESULTS API
// ============================================================================

export const results = {
  /**
   * Submit quiz answers
   * @param {number|string} quizId - The ID of the quiz being submitted
   * @param {Array} answers - Array of selected answer indices
   * @returns {Promise<Object>} Result data including score
   */
  submit: async (quizId, answers) => {
    try {
      const response = await api.post(`/quizzes/${quizId}/submit`, { answers });
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  },

  /**
   * Get all results for the current user
   * @returns {Promise<Array>} List of results
   */
  getAll: async () => {
    try {
      const response = await api.get('/results');
      return response.data;
    } catch (error) {
      throw handleApiError(error);
    }
  }
};

// ============================================================================
// HELPER FUNCTIONS
// ============================================================================

/**
 * Standardized error handler
 * @param {Object} error - The axios error object
 * @returns {Object} A standardized error object
 */
const handleApiError = (error) => {
  if (error.response) {
    // The request was made and the server responded with a status code
    // that falls out of the range of 2xx
    console.error('API Error Data:', error.response.data);
    console.error('API Error Status:', error.response.status);
    return {
      message: error.response.data.message || error.response.data.error || 'An error occurred',
      status: error.response.status,
      data: error.response.data
    };
  } else if (error.request) {
    // The request was made but no response was received
    console.error('API No Response:', error.request);
    return {
      message: 'No response from server. Please check your connection.',
      status: 0
    };
  } else {
    // Something happened in setting up the request that triggered an Error
    console.error('API Request Error:', error.message);
    return {
      message: error.message,
      status: -1
    };
  }
};

export default api;
