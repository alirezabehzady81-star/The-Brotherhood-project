import { FiSearch } from "react-icons/fi";

export default function NewsHeader({
  placeholder = "چی میخوای یاد بدونی؟...",
  onSearch,
}) {
  return (
    <section dir="rtl" className="w-full max-w-xl">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSearch?.(new FormData(e.currentTarget).get("q"));
        }}
        className="relative mt-6 sm:mt-8 flex h-14 sm:h-16 w-full items-center rounded-3xl bg-white px-4 sm:px-5 shadow-[0_2px_12px_rgba(0,0,0,0.08)]"
      >
        <input
          type="text"
          name="q"
          placeholder={placeholder}
          className="h-full w-full min-w-0 bg-transparent pl-14 sm:pl-16 text-sm text-slate-700 outline-none placeholder:text-gray-400"
        />
        <button
          type="submit"
         
          className="absolute top-1/2 left-2 flex size-10 sm:size-12 -translate-y-1/2 items-center justify-center rounded-full bg-orange-500 text-lg sm:text-xl text-white transition hover:bg-orange-600"
        >
          <FiSearch />
        </button>
      </form>
    </section>
  );
}
