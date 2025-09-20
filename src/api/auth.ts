import api from "./axios";

export const register = (payload: any) => api.post("/auth/register", payload);
export const confirmEmail = (token: string) => api.get(`/auth/confirm?token=${encodeURIComponent(token)}`);
export const login = (payload: any) => api.post("/auth/login", payload);
export const logout = () => api.post("/auth/logout");
export const send2fa = (userId: string) => api.post("/auth/2fa/send", { userId });
export const verify2fa = (payload: { userId: string; otp: string }) => api.post("/auth/2fa/verify", payload);