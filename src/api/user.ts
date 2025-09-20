import api from "./axios";

export const getMe = () => api.get("/users/me");
export const updateMe = (payload: any) => api.put("/users/me", payload);
