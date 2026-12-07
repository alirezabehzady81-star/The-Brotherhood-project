import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router-dom";
import { useGetListNewsCategory } from "../../services/ArticleNews/GetListNewsCategory";

const suggestedImages = [
  "/src/img/f4e701a9a7f2a7fb0c9fd179bc58e1671a7757b9 (4).png",
  "/src/img/fbbfaff3f58b4edefff1cdd827e82897ce1e29f8.png",
  "/src/img/f4e701a9a7f2a7fb0c9fd179bc58e1671a7757b9 (3).png",
];

function PostListCard({
  title,
  caption,
  items = [],
  images = [],
  linkText = "مشاهده مطلب",
  imageClassName = "rounded-full",
}) {
  return (
    <section
      dir="rtl"
      className="w-full max-w-sm rounded-2xl bg-white px-4 py-6 text-right shadow-md"
    >
      <div>
        <h3 className="text-center text-base font-bold text-slate-800">{title}</h3>
        {caption && (
          <p className="mb-6 mt-2 text-center text-[11px] text-gray-400">{caption}</p>
        )}
      </div>

      <ul className="flex flex-col gap-4">
        {items.map((item, index) => (
          <li
            key={item.id}
            className="relative flex items-center gap-3 rounded-xl bg-white p-3 shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
          >
            <img
              src={images[index]}
              alt={item.title}
              className={`absolute -left-2 -top-2 size-20 object-cover ${imageClassName}`}
            />
            <div className="ml-20 flex flex-1 flex-col gap-2 py-3">
              <h4 className="text-xs font-bold text-slate-800">{item.categoryName}</h4>
              <Link
                to={item.to ?? "#"}
                className="flex w-full items-center justify-between text-[11px] font-medium text-teal-500"
              >
                {linkText}
                <MdKeyboardArrowLeft className="text-sm" />
              </Link>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Courses() {
  const { data, isLoading, isError } = useGetListNewsCategory();

  if (isLoading) return <p className="text-center">در حال بارگذاری...</p>;
  if (isError) return <p className="text-center">خطا در دریافت اطلاعات</p>;

  return (
    <PostListCard
      title="پادکست‌ها"
      caption="بشنوید و یاد بگیرید"
      items={data?.slice(6, 9) ?? []}
      images={suggestedImages}
    />
  );
}