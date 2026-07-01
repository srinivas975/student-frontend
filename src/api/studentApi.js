import axios from 'axios';

// Base URL points to your local Spring Boot API running on port 8080
const API_BASE = 'http://localhost:8080/api/students'; //

// All API functions return Promises for our UI components to use
export const getAllStudents = () =>
    axios.get(API_BASE); //

export const getStudentById = (id) =>
    axios.get(`${API_BASE}/${id}`); //

export const createStudent = (student) =>
    axios.post(API_BASE, student); //

export const updateStudent = (id, student) =>
    axios.put(`${API_BASE}/${id}`, student); //

export const deleteStudent = (id) =>
    axios.delete(`${API_BASE}/${id}`); //

export const searchStudents = (name) =>
    axios.get(`${API_BASE}/search?name=${name}`); //