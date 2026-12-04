import { http } from "../interceptor";

export const verifyMessage = (phoneNumber, verifyCode) =>
  http.post("/Sign/VerifyMessage", { gmail: phoneNumber, verifyCode });