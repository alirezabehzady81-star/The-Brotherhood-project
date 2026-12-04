
import { Field, Form, Formik } from "formik";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import { BackToHomeBtn } from "../Singup/components/BackToHomeBtn";
import { loginUser } from "../../../../services/Auth/Login";

const LogIn_Step1 = () => {
  const navigate = useNavigate();
  const [apiError, setApiError] = useState("");

  const handleLogin = async (values, { setSubmitting }) => {
    setApiError("");

    try {
      const response = await loginUser(values);
      const result = response.data;

      if (result.success) {
        const token =
          result.token ||
          result.data?.token ||
          result.accessToken ||
          result.data?.accessToken;

        if (!token) {
          setApiError("ورود موفق بود اما توکن دریافت نشد.");
          return;
        }

        localStorage.setItem("accessToken", token);
        navigate("/userpanel", { replace: true });
      } else {
        setApiError(result.message || "اطلاعات ورود صحیح نیست.");
      }
    } catch (error) {
      setApiError(
        error.response?.data?.message ||
        "ورود به حساب کاربری با خطا مواجه شد."
      );
    } finally {
      setSubmitting(false);
    }
  };
  const handleLogout = () => {
    localStorage.removeItem("accessToken")
    localStorage.removeItem("refreshToken")
    navigate("/userpanel/dashboard");
  }

  return (
    <div className="flex justify-center">
      <div className="w-238 h-157.75 flex justify-around">
        <div className="flex flex-col gap-19 py-25.5 text-[24px] text-[#006865] font-bold text-left">
          <div>ثبت نام</div>
          <div>ورود</div>
        </div>

        <div className="relative flex items-center justify-center w-217.25 h-157.75 bg-[url(../../../../../../../public/images/Layout/AuthLayout/Rectangle81Login.svg)] bg-no-repeat bg-contain">
          <div className="text-center flex flex-col items-center gap-10 justify-center w-97.25 h-100 bg-[url(../../../../../../../public/images/Layout/AuthLayout/Rectangle84.svg)] bg-position-[50%] bg-cover bg-no-repeat rounded-[15px]">

            <h2 className="block text-[#005351] text-[25px] font-bold">
              ورود به حساب کاربری
            </h2>

            <Formik
              initialValues={{
                phoneOrGmail: "",
                password: "",
                rememberMe: false,
              }}
              onSubmit={handleLogin}
            >
              {({ isSubmitting }) => (
                <Form className="flex flex-col items-center gap-4">

                  <Field
                    name="phoneOrGmail"
                    type="text"
                    className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] inset-shadow-[0_1px_2px_0_rgba(0,0,0,0.25)] bg-[#F7F7F7] indent-5 text-[12px] font-bold"
                    placeholder="شماره همراه یا ایمیل"
                    autoComplete="username"
                  />

                  <Field
                    name="password"
                    type="password"
                    className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] inset-shadow-[0_1px_2px_0_rgba(0,0,0,0.25)] bg-[#F7F7F7] indent-5 text-[12px] font-bold"
                    placeholder="رمز عبور"
                    autoComplete="current-password"
                  />

                  <div className="flex w-66.5 justify-between">
                    <div className="flex gap-2">
                      <Field id="saveMe" name="rememberMe" type="checkbox" />
                      <label className="text-[#AAAAAA]" htmlFor="saveMe">
                        مرا به خاطر بسپار
                      </label>
                    </div>

                    <button
                      type="button"
                      className="text-[#E48900] text-[13px]"
                    >
                      فراموشی رمز عبور
                    </button>
                  </div>

                  {apiError && (
                    <p className="text-red-500 text-[12px]">
                      {apiError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E48900] w-33.25 h-8.75 rounded-[21px] text-white text-center text-[13px] font-bold leading-8.75 disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال ورود..." : "ورود"}
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      navigate("/Authentication/singUp/step1")
                    }
                    className="text-[#008E8B] text-[12px] font-bold"
                  >
                    ثبت نام
                  </button>

                </Form>
              )}
            </Formik>
          </div>

          <div className="w-15 h-15 relative -right-3 -top-25 bg-[url(../../../../../../../public/images/Layout/AuthLayout/Rectangle85.svg)] bg-no-repeat bg-cover text-center leading-15 text-[20px] text-[#D47300]">
            1
          </div>

          <BackToHomeBtn />
        </div>
      </div>
    </div>
  );
};

export { LogIn_Step1 };
