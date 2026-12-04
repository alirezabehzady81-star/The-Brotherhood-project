import NewsHeader from "./Search";

export const HeaderContent = () => {
  return (
    <div className="overflow-hidden">
      <div
        dir="rtl"
        className="w-full min-h-120 lg:min-h-163 flex flex-col lg:flex-row items-center justify-center relative px-4 md:px-6"
      >
        <div className="w-full lg:w-1/2 flex justify-center py-10 lg:py-0">
          <div className="w-full max-w-130 space-y-3 flex flex-col">
            <div className="flex flex-row flex-wrap gap-2">
              <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-[#434343]">
                عنوان
              </h1>
              <h1 className="font-bold text-4xl sm:text-5xl lg:text-6xl text-[#01CEC9]">
                آموزشگاه
              </h1>
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-normal text-base sm:text-xl text-[#555555] text-right leading-8">
                مرجع اموزش زنده و تعاملی برنامه نویسی حوزه وب
              </span>
              <span className="font-normal text-base sm:text-xl text-[#555555] text-right leading-8">
                با دسترسی به بیش از هفت هزار ویدیوی اموزشی به زبان فارسی
              </span>
            </div>

            <NewsHeader />
          </div>
        </div>

        <div
          dir="ltr"
          className="hidden lg:flex w-1/2 relative items-center justify-center"
        >
          <img
            src="/src/img/hero section main shape.svg"
            alt=""
            className="w-full max-w-md h-auto object-contain"
          />

          <div className="absolute -top-6 right-10 w-34.75">
            <img src="/src/img/1000 student.svg" alt="" className="w-full h-auto" />
          </div>

          <div className="absolute bottom-10 left-0 w-34.75">
            <img src="/src/img/50 teacher.svg" alt="" className="w-full h-auto" />
          </div>
        </div>
      </div>
    </div>
  );
};