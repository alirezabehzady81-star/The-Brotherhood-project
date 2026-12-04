import { http } from "../interceptor";

export const verifyMessage = (email, verifyCode) =>
  http.post("/Sign/VerifyMessage", {
    gmail: email,
    verifyCode,
  });