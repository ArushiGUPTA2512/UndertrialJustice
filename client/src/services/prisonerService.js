import api from "./api";

export const getPrisoners = async () => {
  const response = await api.get("/prisoners");

  return response.data;
};

export const getPrisonerById = async (id) => {
  const response = await api.get(
    `/prisoners/${id}`
  );

  return response.data;
};

export const addPrisoner = async (data) => {
  const response = await api.post(
    "/prisoners",
    data
  );

  return response.data;
};

export const updatePrisoner = async (
  id,
  data
) => {
  const response = await api.put(
    `/prisoners/${id}`,
    data
  );

  return response.data;
};

export const deletePrisoner = async (id) => {
  const response = await api.delete(
    `/prisoners/${id}`
  );

  return response.data;
};