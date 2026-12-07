import { FiUser, FiCalendar, FiEye } from "react-icons/fi";
import { MdOutlineBookmarkBorder } from "react-icons/md";

export default function NewsCard({ title, author, date, views }) {
  return (
    <div
      dir="rtl"
      className="block w-full rounded-tr-4xl bg-linear-to-l from-teal-100 via-teal-50 to-orange-50 px-4 py-4 sm:px-6 sm:py-6 shadow-sm transition hover:shadow-md"
    >
      <div className="flex items-start gap-2">
        <span className="mt-2 size-2 shrink-0 rounded-full bg-teal-400" />
        <h3 className="text-base sm:text-lg font-bold leading-7 text-[#005351]">
          {title}
        </h3>
      </div>

      <div className="mt-4 sm:mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-gray-400">
        <span className="flex items-center gap-1.5">
          <FiEye className="text-sm" />
          {views} بازدید
        </span>

        <span className="flex items-center gap-1.5">
          <FiCalendar className="text-sm" />
          {date}
        </span>

        <span className="flex items-center gap-1.5">
          <FiUser className="text-sm" />
          {author}
        </span>

        <button
          type="button"
          aria-label="ذخیره"
          onClick={(e) => e.preventDefault()}
          className="mr-auto text-lg text-teal-500 hover:text-teal-600"
        >
          <MdOutlineBookmarkBorder />
        </button>
      </div>
    </div>
  );
}