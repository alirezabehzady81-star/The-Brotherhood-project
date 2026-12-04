
import { ErrorMessage, Field, Form, Formik } from "formik";
import { useLocation, useNavigate, Navigate } from "react-router-dom";
import { registerUser } from "/src/services/Auth/StepThree";
import { BackToLastStepBtn } from "./components/BackToLastStepBtn";

const validate = (values) => {
  const errors = {};

  if (!values.phoneNumber) {
    errors.phoneNumber = "شماره همراه را وارد کنید";
  } else if (!/^09\d{9}$/.test(values.phoneNumber)) {
    errors.phoneNumber = "شماره همراه معتبر نیست";
  }

  if (!values.password) {
    errors.password = "رمز عبور را وارد کنید";
  } else if (values.password.length < 6) {
    errors.password = "رمز عبور حداقل باید ۶ کاراکتر باشد";
  }

  if (!values.confirmPassword) {
    errors.confirmPassword = "تکرار رمز عبور را وارد کنید";
  } else if (values.password !== values.confirmPassword) {
    errors.confirmPassword = "رمزهای عبور یکسان نیستند";
  }

  return errors;
};

const getErrorMessage = (error) => {
  const data = error.response?.data;
  const firstError = data?.errors
    ? Object.values(data.errors).flat()[0]
    : null;

  return data?.message || firstError || "خطا در ثبت‌نام";
};

const SingUp_Step3 = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  if (!email) {
    return <Navigate to="/Authentication/singUp/step1" replace />;
  }

  const handleSubmit = async (values, { setStatus }) => {
    setStatus(null);

    try {
      const res = await registerUser({
        gmail: email,
        password: values.password,
        phoneNumber: values.phoneNumber,
      });

      const data = res.data ?? res;

      if (data.success) {
        navigate("/Authentication/login", {
          state: { email },
          replace: true,
        });
      } else {
        setStatus(data.message || "ثبت‌نام ناموفق بود");
      }
    } catch (error) {
      setStatus(getErrorMessage(error));
      console.error("REGISTER ERROR:", error.response?.data || error);
    }
  };

  return (
    <div className="flex justify-center">
      <div className="w-238 h-157.75 flex justify-around">
        <div className="flex flex-col gap-17 py-25.5 text-[24px] text-[#006865] font-bold text-left">
          <div>ثبت نام</div>
          <div>ورود</div>
        </div>

        <div className="relative flex items-center justify-center w-217.25 h-157.75 bg-[url('/images/Layout/AuthLayout/Rectangle81.svg')] bg-no-repeat bg-contain">
          <div className="text-center flex flex-col items-center gap-6 justify-center w-97.25 h-100 bg-[url('/images/Layout/AuthLayout/RectangleStep3.svg')] bg-position-[50%] bg-cover bg-no-repeat rounded-[15px]">
            <h2 className="text-[#005351] text-[25px] font-bold">
              تکمیل ثبت‌نام
            </h2>

            <p dir="ltr" className="text-[#008A86] text-[12px]">
              {email}
            </p>

            <Formik
              initialValues={{
                phoneNumber: "",
                password: "",
                confirmPassword: "",
              }}
              validate={validate}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form className="flex flex-col items-center gap-3">
                  <div className="relative">
                    <Field
                      name="phoneNumber"
                      type="tel"
                      maxLength={11}
                      placeholder="شماره همراه"
                      className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] bg-[#F7F7F7] px-5 text-[12px] font-bold"
                    />
                    <ErrorMessage
                      name="phoneNumber"
                      component="p"
                      className="absolute top-full mt-1 text-red-600 text-[11px]"
                    />
                  </div>

                  <div className="relative">
                    <Field
                      name="password"
                      type="password"
                      placeholder="رمز عبور"
                      className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] bg-[#F7F7F7] px-5 text-[12px] font-bold"
                    />
                    <ErrorMessage
                      name="password"
                      component="p"
                      className="absolute top-full mt-1 text-red-600 text-[11px]"
                    />
                  </div>

                  <div className="relative">
                    <Field
                      name="confirmPassword"
                      type="password"
                      placeholder="تأیید رمز عبور"
                      className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] bg-[#F7F7F7] px-5 text-[12px] font-bold"
                    />
                    <ErrorMessage
                      name="confirmPassword"
                      component="p"
                      className="absolute top-full mt-1 text-red-600 text-[11px]"
                    />
                  </div>

                  {status && (
                    <p className="text-red-600 text-[11px]">
                      {status}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E48900] w-33.25 h-8.75 rounded-[21px] text-white text-center text-[13px] font-bold disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال ثبت‌نام..." : "ایجاد حساب"}
                  </button>
                </Form>
              )}
            </Formik>
          </div>

          <div className="w-15 h-15 relative -right-3 top-30 bg-[url('/images/Layout/AuthLayout/Rectangle85.svg')] bg-no-repeat bg-cover text-center leading-15 text-[20px] text-[#D47300]">
            3
          </div>

          <BackToLastStepBtn />
        </div>
      </div>
    </div>
  );
};

export { SingUp_Step3 };
