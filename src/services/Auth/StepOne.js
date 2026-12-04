import { http } from "../interceptor";

export const sendVerifyMessage = (phoneNumber) =>
  http.post("/Sign/SendVerifyMessage", { gmail: phoneNumber });