import api from "./api";

export const getTodayPlayerByHair = async () => {
  const response = await api.get(`/api/by-hair`);
  return response.data;
};

export const betTodayPlayerByHair = async (id: number) => {
  const response = await api.post("/api/by-hair/bet", { id });
  return response.data;
};
