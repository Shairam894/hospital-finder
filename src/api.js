const BASE = 'http://localhost:5000/api';

const api = async (path, method = 'GET', body = null) => {
  const options = {
    method,
    headers: { 'Content-Type': 'application/json' },
  };
  if (body) options.body = JSON.stringify(body);
  const res = await fetch(`${BASE}${path}`, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Request failed');
  return data;
};

// Auth
export const registerUser     = (data) => api('/auth/register', 'POST', data);
export const loginUser        = (data) => api('/auth/user/login', 'POST', data);
export const loginAdmin       = (data) => api('/auth/admin/login', 'POST', data);
export const loginHospital    = (data) => api('/auth/hospital/login', 'POST', data);

// Hospitals
export const getHospitals          = ()         => api('/hospitals');
export const getHospitalsByDisease = (disease)  => api(`/hospitals/disease/${encodeURIComponent(disease)}`);
export const getHospital           = (id)       => api(`/hospitals/${id}`);
export const addHospital           = (data)     => api('/hospitals', 'POST', data);
export const updateHospital        = (id, data) => api(`/hospitals/${id}`, 'PUT', data);

// Doctors
export const getDoctors          = ()           => api('/doctors');
export const getDoctorsByHospital = (hospitalId) => api(`/doctors/hospital/${hospitalId}`);
export const getSlotsByDoctor    = (doctorId)   => api(`/doctors/${doctorId}/slots`);
export const addDoctor           = (data)       => api('/doctors', 'POST', data);
export const addSlot             = (doctorId, data) => api(`/doctors/${doctorId}/slots`, 'POST', data);

// Appointments
export const getAppointments        = ()         => api('/appointments');
export const getUserAppointments    = (userId)   => api(`/appointments/user/${userId}`);
export const bookAppointment        = (data)     => api('/appointments', 'POST', data);
export const updateAppointmentStatus = (id, status) => api(`/appointments/${id}/status`, 'PUT', { status });

// Users
export const getUsers      = ()         => api('/users');
export const getUserProfile = (id)      => api(`/users/${id}`);
export const updateUser    = (id, data) => api(`/users/${id}`, 'PUT', data);
