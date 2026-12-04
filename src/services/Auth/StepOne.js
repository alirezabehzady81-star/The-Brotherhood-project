import { http } from "../interceptor";

export const sendVerifyMessage = (email) =>
  http.post("/Sign/SendVerifyMessage", {
    gmail: email,
  });