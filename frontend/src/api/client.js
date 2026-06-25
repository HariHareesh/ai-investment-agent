import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const researchCompany = async (companyName) => {
  const response = await api.post("/research", {
    companyName,
  });

  return response.data;
};