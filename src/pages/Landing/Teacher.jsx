export const TeacherContent = ({
  title = "محبوب ترین دسته بندی ها",
  caption = "گستره وسیعی از محبوب ترین دوره ها",
}) => {
  return (
    <section className="w-full px-4 py-10">
      {/* هدر */}
      <div className="flex flex-col items-center text-center">
        <div className="flex items-center gap-2">
          <span className="size-2.5 rounded-full bg-teal-400" />
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">{title}</h2>
        </div>
        <p className="mt-2 text-xs text-gray-400 sm:text-sm">{caption}</p>
      </div>

      {/* بنر */}
      <div className="relative mx-auto mt-10 w-full max-w-6xl">
        {/* پس‌زمینه: توی موبایل ارتفاع خودش رو از محتوا می‌گیره */}
        <img
          src="/src/img/Rectangle 15.svg"
          alt=""
          className="absolute inset-0 -z-0 h-full w-full rounded-3xl object-cover"
        />

        <div
          dir="rtl"
          className="relative flex flex-col items-center gap-6 px-4 py-8
                     md:flex-row md:justify-between md:gap-10 md:px-12 md:py-0 md:min-h-[400px]"
        >
          <div className="flex w-full flex-col gap-3 text-center md:w-1/2 md:text-right">
            <h3 className="flex flex-wrap justify-center gap-x-2 text-xl font-bold sm:text-2xl md:justify-start">
              <span className="text-[#003231]">برترین اساتید</span>
              <span className="text-[#006865]">رو همینجا پیدا می کنید!!</span>
            </h3>
            <p className="text-sm leading-7 text-[#555555] sm:text-base md:text-lg md:leading-8">
              برجسته ترین اساتید بزرگترین مجموعه برنامه نویسی
              <br className="hidden md:block" />
              استان مازندران رو بهتر بشناسیم !
            </p>
          </div>

          <div className="flex w-full justify-center md:w-1/2">
            <img
              src="/src/img/teacher slider.svg"
              alt="اساتید"
              className="h-auto w-64 sm:w-80 md:w-98.75 md:-mt-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default TeacherContent;