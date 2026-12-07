// import { MdKeyboardArrowLeft } from "react-icons/md";
// import { Link } from "react-router-dom";
// import { useGetListNewsCategory } from "../../services/ArticleNews/GetListNewsCategory";

// const suggestedPosts = [
//   { id: 1, title: "چرا فیگما؟", image: "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg", to: "/ArticlesNewsDetail" },
//   { id: 2, title: "چگونه یک مدیر پروژه باشیم؟", image: "/src/img/5e73b9912271dcd8eb60c42cda58f1642e6503a8.jpg", to: "/ArticlesNewsDetail" },
//   { id: 3, title: "سرعت تکنولوژی در قرن ۲۱", image: "/src/img/9c30dd1cf8af56fc7574b0826c5cc94ef1f6daf9.jpg", to: "/ArticlesNewsDetail" },
// ];



// function PostListCard({
//   title,
//   caption,
//   items,
//   linkText = "مشاهده مطلب",
//   imageClassName = "rounded-full",
// }) {

  
//   return (
//     <section
//       dir="rtl"
//       className="w-full max-w-sm rounded-2xl bg-white px-4 py-6 text-right shadow-md"
//     >
//       <div>
//         <h3 className="text-center text-base font-bold text-slate-800">{title}</h3>
//         {caption && (
//           <p className="mb-6 mt-2 text-center text-[11px] text-gray-400">{caption}</p>
//         )}
//       </div>

//       <ul className="flex flex-col gap-4">
//         {items.map((item) => (
//           <li
//             key={item.id}
//             className="relative flex items-center gap-3 rounded-xl bg-white p-3 shadow-[0_2px_10px_rgba(0,0,0,0.08)]"
//           >
//             <img
//               src={item.image}
//               alt={item.title}
//               className={`absolute -left-2 -top-2 size-20 object-cover ${imageClassName}`}
//             />
//             <div className="ml-20 flex flex-1 flex-col gap-2 py-3">
//               <h4 className="text-xs font-bold text-slate-800">{item.title}</h4>
//               <Link
//                 to={item.to ?? "#"}
//                 className="flex w-full items-center justify-between text-[11px] font-medium text-teal-500"
//               >
//                 {linkText}
//                 <MdKeyboardArrowLeft className="text-sm" />
//               </Link>
//             </div>
//           </li>
//         ))}
//       </ul>
//     </section>
//   );
// }

// export default function Sidebar() {
//   const { data, isLoading, isError } = useGetListNewsCategory();

//   if (isLoading) return <p className="text-center">در حال بارگذاری...</p>;
//   if (isError) return <p className="text-center">خطا در دریافت اطلاعات</p>;

//   return (
//     <PostListCard
//       title="مطالب پیشنهادی"
//       caption="این مطالب هم میتونه برای‌تون جالب باشه"
//       items={data?.slice(0, 3).map((item) => ({
//         id: item.id,
//         title: item.title,
//         image: item.image,
//         to: `/ArticlesNewsDetail/${item.id}`,
//       })) ?? []}
//     />
//   );
// }


import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link } from "react-router-dom";
import { useGetListNewsCategory } from "../../services/ArticleNews/GetListNewsCategory";

const suggestedImages = [
  "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg",
  "/src/img/5e73b9912271dcd8eb60c42cda58f1642e6503a8.jpg",
  "/src/img/9c30dd1cf8af56fc7574b0826c5cc94ef1f6daf9.jpg",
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

export default function SuggestedPosts() {
  const { data, isLoading, isError } = useGetListNewsCategory();

  if (isLoading) return <p className="text-center">در حال بارگذاری...</p>;
  if (isError) return <p className="text-center">خطا در دریافت اطلاعات</p>;

  return (
    <PostListCard
      title="مطالب پیشنهادی"
      caption="این مطالب هم میتونه برای‌تون جالب باشه"
      items={data?.slice(0, 3) ?? []}
      images={suggestedImages}
    />
  );
}