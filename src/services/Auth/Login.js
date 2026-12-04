
import { http } from "../interceptor";

export const loginUser = (values) => {
  return http.post("/Sign/Login", {
    phoneOrGmail: values.phoneOrGmail,
    password: values.password,
    rememberMe: values.rememberMe,
  });
};
