export const FavoritesContent = ({
  title = "محبوب ترین دسته بندی ها",
  caption = "گستره وسیعی از محبوب ترین دوره ها",
}) => {
  return (
    <div className="">
      <div className="w-full flex justify-center px-4 py-6 ">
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

      <div className="relative w-full flex justify-center items-center min-h-60 lg:min-h-124 sm:overflow-hidden">
        <img
          src="/src/img/Rectangle 14 (1).svg"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="relative w-full max-w-273 px-4 overflow-x-auto lg:overflow-visible">
          <img
            src="/src/img/category items.svg"
            alt=""
            className="min-w-175 lg:min-w-0 w-full h-auto"
          />
        </div>
      </div>
    </div>
  );
};

export default FavoritesContent;