import NewsHeader from "./Search";

export const HeaderContent = ({
  title = "اخبار و مقالات",
  caption = "با ما خودت رو به روز کن",
}) => {
  return (
    <div className="bg-[#f9f9f9] overflow-hidden">
      <div
        dir="rtl"
        className="w-full min-h-100 lg:min-h-163 flex flex-col lg:flex-row items-center justify-center relative px-4 md:px-6"
      >
        <div className="w-full lg:w-1/2 flex justify-center py-10 lg:py-0">
          <div className="w-full max-w-130 space-y-3 flex flex-col">
            <div className="flex items-center gap-2">
              <span className="size-2.5 rounded-full bg-teal-400" />
              <h2 className="text-lg sm:text-xl font-bold text-slate-900">
                {title}
              </h2>
            </div>

            <p className="text-right mt-2 text-sm sm:text-base text-gray-400">
              {caption}
            </p>

            <NewsHeader />
          </div>
        </div>

        <div
          dir="ltr"
          className="hidden lg:flex w-1/2 relative items-center justify-center"
        >
          <img
            src="/src/img/courses hero section shape.svg"
            alt=""
            className="w-full max-w-md h-auto object-contain"
          />
        </div>
      </div>
    </div>
  );
};
