// API Service for EcoTur Backend
// Usa ruta relativa para que Vite Proxy redirija en desarrollo, o VITE_API_URL en producción
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Obtener token del localStorage
const getToken = () => {
  return localStorage.getItem('token');
};

// Guardar token en localStorage
const saveToken = (token) => {
  localStorage.setItem('token', token);
};

// Eliminar token
const removeToken = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

// Headers por defecto con autenticación
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
  };
  
  if (includeAuth) {
    const token = getToken();
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }
  
  return headers;
};

// Formateador robusto de errores del backend (maneja strings y arrays de validación de FastAPI)
const parseError = async (response) => {
  try {
    const error = await response.json();
    if (error && error.detail) {
      if (typeof error.detail === 'string') {
        return error.detail;
      }
      if (Array.isArray(error.detail)) {
        return error.detail.map(err => {
          const field = err.loc ? err.loc[err.loc.length - 1] : '';
          return `${field ? field + ': ' : ''}${err.msg}`;
        }).join(', ');
      }
    }
    return response.statusText || 'Error en la petición';
  } catch (e) {
    return `Error HTTP ${response.status}`;
  }
};

// ============ USUARIOS ============

export const registerUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify({
        email: userData.email,
        full_name: `${userData.firstName} ${userData.lastName}`,
        phone: userData.phone || '',
        role: userData.role || 'tourist',
        password: userData.password,
        email_verified: userData.email_verified || false,
        phone_verified: userData.phone_verified || false
      })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error en registro');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error registrando usuario:', error);
    throw error;
  }
};

export const loginUser = async (email, password) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password })
    });
    
    if (!response.ok) {
      const errMsg = await parseError(response);
      throw new Error(errMsg);
    }
    
    const data = await response.json();
    
    // Guardar token y datos del usuario
    if (data.token) {
      saveToken(data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  } catch (error) {
    // Distinguir error de red vs error de autenticación
    if (error.message === 'Failed to fetch' || error.message.includes('NetworkError')) {
      throw new Error('No se pudo conectar con el servidor. Verifica que el backend esté corriendo en el puerto 8000.');
    }
    console.error('Error en login:', error);
    throw error;
  }
};

export const getCurrentUser = () => {
  const userStr = localStorage.getItem('user');
  return userStr ? JSON.parse(userStr) : null;
};

export const logoutUser = () => {
  removeToken();
};

// ============ SERVICIOS/OFERTAS ============

export const getServices = async (operatorId = null) => {
  try {
    let url = `${API_BASE_URL}/services`;
    if (operatorId) {
      url += `?operator_id=${operatorId}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(false)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo servicios');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo servicios:', error);
    throw error;
  }
};

export const getService = async (serviceId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/services/${serviceId}`, {
      method: 'GET',
      headers: getHeaders(false)
    });
    
    if (!response.ok) {
      throw new Error('Servicio no encontrado');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo servicio:', error);
    throw error;
  }
};

export const createService = async (serviceData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/services`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(serviceData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error creando servicio');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creando servicio:', error);
    throw error;
  }
};

export const updateService = async (serviceId, serviceData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/services/${serviceId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(serviceData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error actualizando servicio');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error actualizando servicio:', error);
    throw error;
  }
};

export const deleteService = async (serviceId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/services/${serviceId}`, {
      method: 'DELETE',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error eliminando servicio');
    }
    
    return true;
  } catch (error) {
    console.error('Error eliminando servicio:', error);
    throw error;
  }
};

// ============ RESEÑAS ============

export const getReviews = async (operatorId = null, serviceName = null) => {
  try {
    let url = `${API_BASE_URL}/reviews`;
    const params = new URLSearchParams();
    
    if (operatorId) params.append('operator_id', operatorId);
    if (serviceName) params.append('service_name', serviceName);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(false)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo reseñas');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo reseñas:', error);
    throw error;
  }
};

export const getOperatorAverageRating = async (operatorId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/operator/${operatorId}/average`, {
      method: 'GET',
      headers: getHeaders(false)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo promedio de calificación');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo promedio:', error);
    throw error;
  }
};

export const createReview = async (reviewData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(reviewData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error creando reseña');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creando reseña:', error);
    throw error;
  }
};

export const updateReview = async (reviewId, reviewData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reviews/${reviewId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(reviewData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error actualizando reseña');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error actualizando reseña:', error);
    throw error;
  }
};

// ============ RESERVAS ============

export const createReservation = async (reservationData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(reservationData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error creando reserva');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creando reserva:', error);
    throw error;
  }
};

export const getReservations = async (touristId = null, operatorId = null, status = null) => {
  try {
    let url = `${API_BASE_URL}/reservations`;
    const params = new URLSearchParams();
    
    if (touristId) params.append('tourist_id', touristId);
    if (operatorId) params.append('operator_id', operatorId);
    if (status) params.append('status', status);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo reservas');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo reservas:', error);
    throw error;
  }
};

export const getReservation = async (reservationId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}`, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Reserva no encontrada');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo reserva:', error);
    throw error;
  }
};

export const updateReservation = async (reservationId, updateData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updateData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error actualizando reserva');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error actualizando reserva:', error);
    throw error;
  }
};

export const deleteReservation = async (reservationId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/reservations/${reservationId}`, {
      method: 'DELETE',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error cancelando reserva');
    }
    
    return true;
  } catch (error) {
    console.error('Error cancelando reserva:', error);
    throw error;
  }
};

// ============ COMENTARIOS ============

export const getComments = async (operatorId = null, serviceName = null) => {
  try {
    let url = `${API_BASE_URL}/comments`;
    const params = new URLSearchParams();
    
    if (operatorId) params.append('operator_id', operatorId);
    if (serviceName) params.append('service_name', serviceName);
    
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo comentarios');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo comentarios:', error);
    throw error;
  }
};

export const createComment = async (commentData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/comments`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(commentData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error creando comentario');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error creando comentario:', error);
    throw error;
  }
};

export const updateComment = async (commentId, updateData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updateData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error actualizando comentario');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error actualizando comentario:', error);
    throw error;
  }
};

export const deleteComment = async (commentId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/comments/${commentId}`, {
      method: 'DELETE',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error eliminando comentario');
    }
    
    return true;
  } catch (error) {
    console.error('Error al eliminar comentario:', error);
    throw error;
  }
};

// ============ MENSAJES ============

export const sendMessage = async (messageData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify(messageData)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error enviando mensaje');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error enviando mensaje:', error);
    throw error;
  }
};

export const getConversation = async (userId, otherUserId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/conversation/${userId}/${otherUserId}`, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo conversación');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo conversación:', error);
    throw error;
  }
};

export const getInbox = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/inbox/${userId}`, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Error obteniendo bandeja');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error obteniendo bandeja:', error);
    throw error;
  }
};

export const updateMessage = async (messageId, content) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/${messageId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify({ content })
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error al actualizar mensaje');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error al actualizar mensaje:', error);
    throw error;
  }
};

export const deleteMessage = async (messageId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/${messageId}`, {
      method: 'DELETE',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error al eliminar mensaje');
    }
    
    return true;
  } catch (error) {
    console.error('Error al eliminar mensaje:', error);
    throw error;
  }
};

export const setTypingStatus = async (senderId, receiverId, isTyping) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/typing`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({ sender_id: senderId, receiver_id: receiverId, is_typing: isTyping })
    });
    
    if (!response.ok) {
      throw new Error('Error al actualizar estado de escritura');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error al actualizar estado de escritura:', error);
    throw error;
  }
};

export const getTypingStatus = async (senderId, receiverId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/messages/typing/${senderId}/${receiverId}`, {
      method: 'GET',
      headers: getHeaders(true)
    });
    
    if (!response.ok) {
      throw new Error('Error al obtener estado de escritura');
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error al obtener estado de escritura:', error);
    throw error;
  }
};

// ============ ADMIN OPERACIONES ============

export const getUsers = async (role = null, statusFilter = null) => {
  try {
    let url = `${API_BASE_URL}/users/`;
    const params = new URLSearchParams();
    if (role) params.append('role', role);
    if (statusFilter) params.append('status_filter', statusFilter);
    if (params.toString()) {
      url += `?${params.toString()}`;
    }
    const response = await fetch(url, {
      method: 'GET',
      headers: getHeaders(true)
    });
    if (!response.ok) {
      throw new Error('Error al listar usuarios');
    }
    return await response.json();
  } catch (error) {
    console.error('Error al listar usuarios:', error);
    throw error;
  }
};

export const getPendingOperators = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/pending-operators/`, {
      method: 'GET',
      headers: getHeaders(true)
    });
    if (!response.ok) {
      throw new Error('Error al listar operadores pendientes');
    }
    return await response.json();
  } catch (error) {
    console.error('Error al listar operadores pendientes:', error);
    throw error;
  }
};

export const approveOperator = async (operatorId, action, reason = null) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/operators/approval`, {
      method: 'POST',
      headers: getHeaders(true),
      body: JSON.stringify({
        operator_id: operatorId,
        action,
        reason
      })
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error al aprobar/rechazar operador');
    }
    return await response.json();
  } catch (error) {
    console.error('Error al aprobar/rechazar operador:', error);
    throw error;
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'DELETE',
      headers: getHeaders(true)
    });
    if (!response.ok) {
      throw new Error('Error al eliminar usuario');
    }
    return true;
  } catch (error) {
    console.error('Error al eliminar usuario:', error);
    throw error;
  }
};

export const createUser = async (userData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/register`, {
      method: 'POST',
      headers: getHeaders(false),
      body: JSON.stringify(userData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error al crear usuario');
    }
    return await response.json();
  } catch (error) {
    console.error('Error al crear usuario:', error);
    throw error;
  }
};

export const updateUser = async (userId, updateData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
      method: 'PUT',
      headers: getHeaders(true),
      body: JSON.stringify(updateData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.detail || 'Error al actualizar usuario');
    }
    return await response.json();
  } catch (error) {
    console.error('Error al actualizar usuario:', error);
    throw error;
  }
};

export const socialLogin = async (socialData) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/social-login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(socialData)
    });
    
    if (!response.ok) {
      const errMsg = await parseError(response);
      throw new Error(errMsg);
    }
    
    const data = await response.json();
    
    if (data.token) {
      saveToken(data.token);
      localStorage.setItem('user', JSON.stringify(data.user));
    }
    
    return data;
  } catch (error) {
    console.error('Error en social login:', error);
    throw error;
  }
};

export const sendVerificationCodes = async (payload) => {
  try {
    const response = await fetch(`${API_BASE_URL}/users/send-verification`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: payload.email,
        phone: payload.phone,
        email_code: payload.email_code,
        phone_code: payload.phone_code
      })
    });
    
    if (!response.ok) {
      const errMsg = await parseError(response);
      throw new Error(errMsg);
    }
    
    return await response.json();
  } catch (error) {
    console.error('Error sending verification codes:', error);
    throw error;
  }
};

export default {
  registerUser,
  loginUser,
  getCurrentUser,
  logoutUser,
  getServices,
  getService,
  createService,
  updateService,
  deleteService,
  getReviews,
  getOperatorAverageRating,
  createReview,
  updateReview,
  createReservation,
  getReservations,
  getReservation,
  updateReservation,
  deleteReservation,
  getComments,
  createComment,
  updateComment,
  deleteComment,
  sendMessage,
  getConversation,
  getInbox,
  updateMessage,
  deleteMessage,
  setTypingStatus,
  getTypingStatus,
  getUsers,
  getPendingOperators,
  approveOperator,
  deleteUser,
  createUser,
  updateUser,
  socialLogin,
  sendVerificationCodes
};

