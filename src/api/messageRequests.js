import api from "./axios";

export const updateConversationColor = async (data) => {
  const response = await api.post("/api/message/update-color", data);
  return response.data;
};

export const updateConversationBackgroundColor = async (data) => {
  const response = await api.post("/api/message/update-background", data);
  return response.data;
};
