
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Link, useNavigate } from "react-router-dom";
import { sendVerifyMessage } from "/src/services/Auth/StepOne";
import { BackToHomeBtn } from "./components/BackToHomeBtn";

const validate = ({ email }) => {
  const errors = {};

  if (!email) {
    errors.email = "ایمیل را وارد کنید";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = "ایمیل معتبر نیست";
  }

  return errors;
};

const getErrorMessage = (error) => {
  const data = error.response?.data;
  const firstError = data?.errors
    ? Object.values(data.errors).flat()[0]
    : null;

  return data?.message || firstError || "خطا در ارتباط با سرور";
};

const SingUp_Step1 = () => {
  const navigate = useNavigate();

  const handleSubmit = async ({ email }, { setStatus }) => {
    setStatus(null);

    try {
      const res = await sendVerifyMessage(email.trim());
      const data = res.data ?? res;

      if (data.success) {
        navigate("/Authentication/singUp/step2", {
          state: { email: email.trim() },
        });
      } else {
        setStatus(data.message || "ارسال کد تأیید ناموفق بود");
      }
    } catch (error) {
      setStatus(getErrorMessage(error));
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
          <div className="text-center flex flex-col items-center gap-10 justify-center w-97.25 h-100 bg-[url('/images/Layout/AuthLayout/Rectangle84.svg')] bg-position-[50%] bg-cover bg-no-repeat rounded-[15px]">
            <h2 className="text-[#005351] text-[25px] font-bold">
              ایجاد حساب کاربری
            </h2>

            <Formik
              initialValues={{ email: "" }}
              validate={validate}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form className="flex flex-col items-center gap-1.5">
                  <div className="mb-10 relative">
                    <Field
                      name="email"
                      type="email"
                      dir="ltr"
                      placeholder="ایمیل"
                      className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] inset-shadow-[0_1px_2px_0_rgba(0,0,0,0.25)] bg-[#F7F7F7] px-5 text-[12px] font-bold"
                    />

                    <ErrorMessage
                      name="email"
                      component="p"
                      className="absolute w-full top-full mt-1 text-red-600 text-[11px]"
                    />
                  </div>

                  {status && (
                    <p className="text-red-600 text-[11px]">{status}</p>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E48900] w-33.25 h-8.75 rounded-[21px] text-white text-[13px] font-bold disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال ارسال..." : "دریافت کد تأیید"}
                  </button>

                  <Link
                    to="/Authentication/login"
                    className="text-[#008E8B] text-[12px] font-bold"
                  >
                    ورود
                  </Link>
                </Form>
              )}
            </Formik>
          </div>

          <div className="w-15 h-15 relative -right-3 -top-25 bg-[url('/images/Layout/AuthLayout/Rectangle85.svg')] bg-no-repeat bg-cover text-center leading-15 text-[20px] text-[#D47300]">
            1
          </div>

          <BackToHomeBtn />
        </div>
      </div>
    </div>
  );
};

export { SingUp_Step1 };
