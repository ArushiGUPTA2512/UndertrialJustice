import api from "./api";

export const createLegalAidRequest = async (data) => {
  const response = await api.post(
    "/legal-aid",
    data
  );

  return response.data;
};

export const getLegalAidRequests = async () => {
  const response = await api.get(
    "/legal-aid"
  );

  return response.data;
};

export const getLegalAidRequestById =
  async (id) => {
    const response = await api.get(
      `/legal-aid/${id}`
    );

    return response.data;
  };