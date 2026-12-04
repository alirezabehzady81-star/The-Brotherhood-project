
import React, { useEffect, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import hideEyeBtn from "./../../../../../../assets/pictures/common/HideEye.svg";
import saveBtn from "./../../../../../../assets/pictures/common/Save.svg";
import SecurityAccordion from "./SecurityAccordion";
import { http } from "./../../../../../../services/interceptor";

const menus = [
  "تغییر رمز عبور",
  "تایید ورود دو مرحله ای",
  "ایمیل بازیابی",
];

const getErrorMessage = (error) =>
  error?.response?.data?.message ||
  error?.response?.data?.errors?.[0] ||
  "عملیات با خطا مواجه شد.";

const SecurityAccordionList = () => {
  const queryClient = useQueryClient();

  const [activeAccordion, setActiveAccordion] = useState(-1);
  const [showPasswords, setShowPasswords] = useState([false, false, false]);

  const [passwords, setPasswords] = useState({
    oldPassword: "",
    newPassword: "",
    confirmPassword: "",
  });

  const [twoStepAuth, setTwoStepAuth] = useState(false);
  const [recoveryEmail, setRecoveryEmail] = useState("");

  // دریافت تنظیمات امنیتی
  const { data: securityResponse, isLoading } = useQuery({
    queryKey: ["securityInfo"],
    queryFn: async () => {
      const response = await http.get("/SharePanel/GetSecurityInfo");
      console.log("SECURITY INFO:", response.data);
      return response.data;
    },
  });

  useEffect(() => {
    if (!securityResponse) return;

    const info =
      securityResponse?.data ??
      securityResponse?.result ??
      securityResponse;

    setTwoStepAuth(
      info?.twoStepAuth ?? info?.twoStepAuthentication ?? false
    );

    setRecoveryEmail(
      info?.recoveryEmail ?? info?.email ?? ""
    );
  }, [securityResponse]);

  const toggleAccordion = (index) => {
    setActiveAccordion((prev) => (prev === index ? -1 : index));
  };

  const togglePassword = (index) => {
    setShowPasswords((prev) =>
      prev.map((value, i) => (i === index ? !value : value))
    );
  };

  // تغییر رمز عبور
  const changePasswordMutation = useMutation({
    mutationFn: async () => {
      const response = await http.post("/SharePanel/ChangePassword", {
        oldPassword: passwords.oldPassword,
        newPassword: passwords.newPassword,
      });

      return response.data;
    },
    onSuccess: (response) => {
      alert(response?.message || "رمز عبور با موفقیت تغییر کرد.");

      setPasswords({
        oldPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
    },
    onError: (error) => {
      alert(getErrorMessage(error));
    },
  });

  // ذخیره تنظیمات امنیتی
  const editSecurityMutation = useMutation({
    mutationFn: async () => {
      const response = await http.put("/SharePanel/EditSecurity", {
        twoStepAuth,
        recoveryEmail,
        baseUrl: window.location.origin,
      });

      return response.data;
    },
    onSuccess: (response) => {
      alert(
        response?.message ||
        "تنظیمات امنیتی با موفقیت ثبت شد."
      );

      queryClient.invalidateQueries({
        queryKey: ["securityInfo"],
      });
    },
    onError: (error) => {
      alert(getErrorMessage(error));
    },
  });

  const handleChangePassword = () => {
    if (!passwords.oldPassword || !passwords.newPassword) {
      alert("تمام فیلدهای رمز عبور را تکمیل کن.");
      return;
    }

    if (passwords.newPassword !== passwords.confirmPassword) {
      alert("رمز عبور جدید و تکرار آن یکسان نیستند.");
      return;
    }

    changePasswordMutation.mutate();
  };

  const handleSaveSecurity = () => {
    if (
      recoveryEmail &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recoveryEmail)
    ) {
      alert("ایمیل وارد شده معتبر نیست.");
      return;
    }

    editSecurityMutation.mutate();
  };

  return (
    <div className="flex flex-col gap-[25px]">
      {menus.map((menu, index) => (
        <SecurityAccordion
          key={index}
          title={menu}
          isOpen={activeAccordion === index}
          onToggle={() => toggleAccordion(index)}
        >
          {/* Change Password */}
          {index === 0 && (
            <div className="flex flex-col items-center">
              <div className="flex items-end justify-center gap-[15px]">
                {[
                  {
                    title: "رمز عبور فعلی",
                    name: "oldPassword",
                  },
                  {
                    title: "رمز عبور جدید",
                    name: "newPassword",
                  },
                  {
                    title: "تکرار رمز عبور",
                    name: "confirmPassword",
                  },
                ].map((item, i) => (
                  <div key={item.name} className="flex flex-col gap-[6px]">
                    <p className="text-[13px] text-[rgba(151,151,151,1)]">
                      {item.title}
                    </p>

                    <div className="relative w-[220px] h-[40px]">
                      <input
                        type={showPasswords[i] ? "text" : "password"}
                        value={passwords[item.name]}
                        onChange={(e) =>
                          setPasswords((prev) => ({
                            ...prev,
                            [item.name]: e.target.value,
                          }))
                        }
                        className="w-full h-full rounded-[5px] bg-[rgba(251,251,251,1)] shadow-[inset_0px_1px_3px_rgba(0,0,0,0.2)] pr-[42px] pl-[16px] py-[11px] text-left text-[14px] text-[rgba(0,83,81,1)] outline-none"
                      />

                      <button
                        type="button"
                        onClick={() => togglePassword(i)}
                        className="absolute right-[14px] top-1/2 -translate-y-1/2"
                      >
                        <img
                          src={hideEyeBtn}
                          alt=""
                          className="w-[18px] h-[18px] object-contain"
                        />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <button
                type="button"
                disabled={changePasswordMutation.isPending}
                onClick={handleChangePassword}
                className="flex items-center justify-center gap-[7px] w-[132px] h-[30px] mt-[47px] rounded-[25px] bg-[rgba(0,224,219,1)] text-[13px] text-[rgba(0,59,57,1)] disabled:opacity-50"
              >
                {changePasswordMutation.isPending
                  ? "در حال ارسال..."
                  : "ذخیره تغییرات"}

                <img
                  src={saveBtn}
                  alt=""
                  className="w-[15px] h-[15px] object-contain"
                />
              </button>
            </div>
          )}

          {/* Two-Factor Authentication */}
          {index === 1 && (
            <div className="flex flex-col items-center gap-[20px]">
              <div className="flex items-center justify-center gap-[8px]">
                <p className="text-[15px] text-[rgba(0,80,78,1)]">
                  مایل به ورود دومرحله‌ای هستم
                </p>

                <input
                  type="checkbox"
                  checked={twoStepAuth}
                  onChange={(e) => setTwoStepAuth(e.target.checked)}
                  className="appearance-none w-[15px] h-[15px] rounded-[3px] bg-white shadow-[inset_0px_1px_3px_rgba(0,0,0,0.25)] cursor-pointer checked:bg-[rgba(0,80,78,1)] checked:after:content-['✓'] checked:after:flex checked:after:items-center checked:after:justify-center checked:after:text-white checked:after:text-[11px]"
                />
              </div>

              <button
                type="button"
                disabled={editSecurityMutation.isPending || isLoading}
                onClick={handleSaveSecurity}
                className="flex items-center justify-center gap-[7px] w-[132px] h-[30px] rounded-[25px] bg-[rgba(0,224,219,1)] text-[13px] text-[rgba(0,59,57,1)] disabled:opacity-50"
              >
                ذخیره تغییرات
                <img src={saveBtn} alt="" className="w-[15px] h-[15px]" />
              </button>
            </div>
          )}

          {/* Recovery Email */}
          {index === 2 && (
            <div className="flex flex-col items-center">
              <div className="w-[285px] flex justify-start mb-[6px]">
                <p className="text-[13px] text-[rgba(151,151,151,1)]">
                  ایمیل جدید
                </p>
              </div>

              <input
                type="email"
                value={recoveryEmail}
                onChange={(e) => setRecoveryEmail(e.target.value)}
                placeholder="example@gmail.com"
                className="w-[285px] h-[40px] rounded-[5px] bg-[rgba(251,251,251,1)] shadow-[inset_0px_1px_3px_rgba(0,0,0,0.2)] px-[12px] text-left text-[14px] placeholder:text-[rgba(211,211,211,1)] outline-none"
              />

              <button
                type="button"
                disabled={editSecurityMutation.isPending || isLoading}
                onClick={handleSaveSecurity}
                className="flex items-center justify-center gap-[7px] w-[132px] h-[30px] mt-[25px] rounded-[25px] bg-[rgba(0,224,219,1)] text-[13px] text-[rgba(0,59,57,1)] disabled:opacity-50"
              >
                ذخیره تغییرات
                <img src={saveBtn} alt="" className="w-[15px] h-[15px]" />
              </button>
            </div>
          )}
        </SecurityAccordion>
      ))}
    </div>
  );
};

export default SecurityAccordionList;
