import api from "./api";

export const search = async (query: string, categories: string[]) => {
  const response = await api.get("/search", {
    params: {
      q: query,
      categories: categories.length > 0 ? categories : ["youtube"],
    },
    paramsSerializer: { indexes: null },
  });
  return response.data;
};
