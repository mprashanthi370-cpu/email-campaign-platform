import axios from "axios";

const API = "http://localhost:5001/api";

export const getLists = async () => {
  return axios.get(`${API}/lists`);
};

export const getSegments = async () => {
  return axios.get(`${API}/segments`);
};