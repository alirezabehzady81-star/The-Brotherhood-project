import { http } from "../interceptor";

export const registerUser = (data) =>
  http.post("/Sign/Register", data);