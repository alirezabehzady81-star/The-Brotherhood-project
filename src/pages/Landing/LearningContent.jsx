import { CourseItem } from "./CourseItem";
import { DefaultValue } from "./Slider";
import {
  IoIosArrowBack,
  IoIosArrowDropleft,
  IoIosArrowDropright,
} from "react-icons/io";

export const LearningContent = ({
  title = "دوره های آموزشی",
  caption = "به روز ترین دوره هایی که میتونید پیدا کنید",
}) => {
  return (
    <>
      <div className="w-full flex justify-center px-4 py-6">
        <div className="w-full max-w-92 flex flex-col items-center">
          <div className="flex items-center gap-2">
            <span className="size-2.5 shrink-0 rounded-full bg-teal-400" />
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900">
              {title}
            </h2>
          </div>
          <p className="text-center mt-2 text-sm text-gray-400">{caption}</p>
        </div>
      </div>

      <div className="relative w-full flex justify-center px-4 md:px-6 py-6">
        <img
          src="../../img/Rectangle 23.svg"
          alt=""
          className="hidden lg:block absolute right-10 top-1/2 -translate-y-1/2 w-81 h-auto opacity-5 pointer-events-none"
        />

        <div className="relative w-full max-w-296 flex flex-col gap-4">
          {/* Top row: all courses link */}
          <div dir="rtl" className="flex justify-start sm:justify-end">
            <a
              href="#"
              className="flex items-center gap-1.5 text-sm hover:text-teal-600"
            >
              <p>همه دوره ها</p>
              <IoIosArrowBack />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-10">
            <CourseItem />
            <CourseItem />
            <CourseItem />
            <CourseItem />
          </div>

          <div dir="ltr" className="flex justify-center lg:justify-end gap-2">
            <button
              type="button"
              aria-label="قبلی"
              className="text-teal-500 hover:text-teal-600"
            >
              <IoIosArrowDropleft className="size-9" />
            </button>
            <button
              type="button"
              aria-label="بعدی"
              className="text-teal-500 hover:text-teal-600"
            >
              <IoIosArrowDropright className="size-9" />
            </button>
          </div>
        </div>
      </div>

      <div className="flex w-full justify-center px-4">
        <DefaultValue />
      </div>
    </>
  );
};

export default LearningContent;
