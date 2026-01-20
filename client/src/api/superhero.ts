import axios from "axios";
import { Superhero } from "../types/superhero";

const API_URL = process.env.REACT_APP_SUPERHERO_API_URL + "/api/superhero";

export const fetchSuperheroes = async (): Promise<Superhero[]> => {
  const response = await axios.get(`${API_URL}/all`);
  return response.data;
};

export const getSuperheroById = async (id: number): Promise<Superhero> => {
  const response = await axios.get(`${API_URL}/${id}`);
  return response.data;
};

export const createSuperhero = async (superhero: FormData): Promise<{message: string}> => {
  const response = await axios.post(`${API_URL}`, superhero, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const updateSuperhero = async (id: number, superhero: FormData): Promise<{message: string}> => {
  const response = await axios.patch(`${API_URL}/${id}`, superhero, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export const deleteSuperhero = async (id: number): Promise<{message: string}> => {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
};

export const deleteSuperheroImage = async (imageId: number): Promise<{message: string}> => {
  const response = await axios.delete(`${API_URL}/images/${imageId}`);
  return response.data;
};

export const deleteSuperheroSuperpower = async (superpowerId: number): Promise<{message: string}> => {
  const response = await axios.delete(`${API_URL}/superpowers/${superpowerId}`);
  return response.data;
};
