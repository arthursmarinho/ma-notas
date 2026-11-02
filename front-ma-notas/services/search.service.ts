import api from "./api";

export const search = async (query: string) => {
  const response = await api.post("/books/search", { title: query });
  return response.data;
};
