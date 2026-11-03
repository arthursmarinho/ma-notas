import api from "./api";

export const search = async (query: string) => {
  const response = await api.get(`/search?q=${query}`);
  return response.data;
};
