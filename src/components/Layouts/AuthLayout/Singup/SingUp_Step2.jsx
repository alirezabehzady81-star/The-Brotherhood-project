import { useEffect, useState } from "react";
import { ErrorMessage, Field, Form, Formik } from "formik";
import { Navigate, useLocation, useNavigate } from "react-router-dom";
import { verifyMessage } from "/src/services/Auth/StepTow";
import { sendVerifyMessage } from "/src/services/Auth/StepOne";
import { BackToLastStepBtn } from "./components/BackToLastStepBtn";

const STEP1_PATH = "/Authentication/singUp/step1";
const STEP3_PATH = "/Authentication/singUp/step3";
const RESEND_SECONDS = 120;

const validate = ({ verifyCode }) => {
  const errors = {};
  if (!verifyCode) {
    errors.verifyCode = "کد تایید را وارد کنید";
  } else if (!/^\d{4,6}$/.test(verifyCode)) {
    errors.verifyCode = "کد تایید معتبر نیست";
  }
  return errors;
};

const getErrorMessage = (error) => {
  const d = error.response?.data;
  const firstValidation = d?.errors && Object.values(d.errors).flat()[0];
  return d?.message || firstValidation || d?.title || "خطا در ارتباط با سرور";
};

const SingUp_Step2 = () => {
  const navigate = useNavigate();
  const { state } = useLocation();
  const phoneNumber = state?.phoneNumber;

  const [seconds, setSeconds] = useState(RESEND_SECONDS);
  const [resendLoading, setResendLoading] = useState(false);
  const [resendMsg, setResendMsg] = useState({ type: "", text: "" });

  // تایمر دریافت دوباره کد
  useEffect(() => {
    if (seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [seconds]);

  // بدون شماره (مثلا رفرش صفحه) برگرد مرحله ۱
  if (!phoneNumber) return <Navigate to={STEP1_PATH} replace />;

  const handleSubmit = async ({ verifyCode }, { setStatus }) => {
    setStatus(null);
    try {
      const res = await verifyMessage(phoneNumber, verifyCode);
      const data = res.data ?? res;

      if (data.success) {
        navigate(STEP3_PATH, { state: { phoneNumber } });
      } else {
        setStatus(data.message || "کد تایید نادرست است");
      }
    } catch (error) {
      setStatus(getErrorMessage(error));
    }
  };

  const handleResend = async () => {
    setResendMsg({ type: "", text: "" });
    setResendLoading(true);
    try {
      const res = await sendVerifyMessage(phoneNumber);
      const data = res.data ?? res;

      if (data.success) {
        setSeconds(RESEND_SECONDS);
        setResendMsg({ type: "ok", text: "کد جدید ارسال شد" });
      } else {
        setResendMsg({ type: "err", text: data.message || "ارسال کد ناموفق بود" });
      }
    } catch (error) {
      setResendMsg({ type: "err", text: getErrorMessage(error) });
    } finally {
      setResendLoading(false);
    }
  };

  const mm = String(Math.floor(seconds / 60)).padStart(2, "0");
  const ss = String(seconds % 60).padStart(2, "0");
  const displayPhone = "+98" + phoneNumber.slice(1);

  return (
    <div className="flex justify-center">
      <div className="w-238 h-157.75 flex justify-around">
        <div className="flex flex-col gap-17 py-25.5 text-[24px] text-[#006865] font-bold text-left">
          <div>ثبت نام</div>
          <div>ورود</div>
        </div>

        <div className="relative flex items-center justify-center w-217.25 h-157.75 bg-[url('/images/Layout/AuthLayout/Rectangle81.svg')] bg-no-repeat bg-contain">
          <div className="text-center flex flex-col items-center gap-10 justify-center w-97.25 h-100 bg-[url('/images/Layout/AuthLayout/RectangleStep2.svg')] bg-position-[50%] bg-cover bg-no-repeat rounded-[15px]">
            <h2 className="text-[#005351] text-[25px] font-bold">کد تایید</h2>

            <div className="text-[13px] font-normal">
              <p>
                کد تایید به شماره
                <span dir="ltr" className="text-[#008A86]">
                  {" "}{displayPhone}{" "}
                </span>
                ارسال شده است
              </p>
              <p>
                در صورت مغایرت روی{" "}
                <button
                  type="button"
                  onClick={() => navigate(STEP1_PATH)}
                  className="text-[#008A86] cursor-pointer"
                >
                  ویرایش
                </button>{" "}
                کلیک کنید
              </p>
            </div>

            <Formik
              initialValues={{ verifyCode: "" }}
              validate={validate}
              onSubmit={handleSubmit}
            >
              {({ isSubmitting, status }) => (
                <Form className="flex flex-col items-center gap-1.5">
                  <div className="mb-10 relative">
                    <Field
                      name="verifyCode"
                      type="text"
                      inputMode="numeric"
                      autoComplete="one-time-code"
                      maxLength={6}
                      dir="ltr"
                      placeholder="کد تایید"
                      className="w-66.5 h-11.75 rounded-[9px] border border-[#ddd] inset-shadow-[0_1px_2px_0_rgba(0,0,0,0.25)] bg-[#F7F7F7] indent-5 text-[12px] font-bold"
                    />
                    <ErrorMessage
                      name="verifyCode"
                      component="p"
                      className="absolute w-full top-full mt-1 text-red-600 text-[11px]"
                    />
                  </div>

                  {status && <p className="text-red-600 text-[11px]">{status}</p>}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="bg-[#E48900] w-33.25 h-8.75 rounded-[21px] text-white text-center text-[13px] font-bold disabled:opacity-50"
                  >
                    {isSubmitting ? "در حال بررسی..." : "ایجاد حساب"}
                  </button>

                  <button
                    type="button"
                    onClick={handleResend}
                    disabled={seconds > 0 || resendLoading}
                    className="text-[#008E8B] text-[12px] font-bold disabled:opacity-50"
                  >
                    {seconds > 0
                      ? `دریافت دوباره کد (${mm}:${ss})`
                      : resendLoading
                      ? "در حال ارسال..."
                      : "دریافت دوباره کد"}
                  </button>

                  {resendMsg.text && (
                    <p
                      className={`text-[11px] ${
                        resendMsg.type === "ok" ? "text-green-700" : "text-red-600"
                      }`}
                    >
                      {resendMsg.text}
                    </p>
                  )}
                </Form>
              )}
            </Formik>
          </div>

          <div className="w-15 h-15 relative -right-3 top-1.25 bg-[url('/images/Layout/AuthLayout/Rectangle85.svg')] bg-no-repeat bg-cover text-center leading-15 text-[20px] text-[#D47300]">
            2
          </div>
          <BackToLastStepBtn />
        </div>
      </div>
    </div>
  );
};

export { SingUp_Step2 };