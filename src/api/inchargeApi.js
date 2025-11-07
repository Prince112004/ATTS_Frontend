// src/api/inchargeApi.js
import axios from "axios";

const BASE_URL = "http://localhost:5000/api/incharge";

const Authheader = () => ({
  headers: {
    Authorization: `Bearer ${localStorage.getItem("token")}`,
  },
});

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Get all incharge data
export const getInchargeData = async () => {
  try {
    const res = await api.get("/data", Authheader());
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to fetch data from Server";
  }
};

// Add teacher
export const addTeacher = async (teacherData) => {
  try {
    const res = await api.post("/addTeacher", teacherData, Authheader());
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to add the teacher";
  }
};

// Add subject
export const addSubject = async (subjectData) => {
  try {
    const res = await api.post("/addSubject", subjectData, Authheader());
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to add the subject";
  }
};

// Assign HODs
export const assignHod = async (hodsData) => {
  try {
    const res = await api.post("/addHod", hodsData, Authheader());
    return res.data;
  } catch (err) {
    throw err.response?.data?.message || "Failed to assign HODs";
  }
};
