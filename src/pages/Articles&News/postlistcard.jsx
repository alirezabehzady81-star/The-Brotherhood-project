// import { MdKeyboardArrowLeft } from "react-icons/md";
// import { Link } from "react-router-dom";
// import { useSuggestedNews, useTopCourses } from "../../services/ArticleNews/Sidebar";

// const toList = (data) =>
//   Array.isArray(data) ? data : data?.news ?? data?.courseFilterDtos ?? data?.items ?? [];

// function PostListCard({ title, caption, items, isLoading, isError, linkText, imageClassName = "rounded-full" }) {
//   return (
//     <section dir="rtl" className="w-full max-w-sm rounded-2xl bg-white px-4 py-6 text-right shadow-md">
//       <h3 className="text-center text-base font-bold text-slate-800">{title}</h3>
//       <p className="mb-6 mt-2 text-center text-[11px] text-gray-400">{caption}</p>

//       {isLoading && <p className="text-center text-sm">در حال بارگذاری...</p>}
//       {isError && <p className="text-center text-sm text-red-500">خطا در دریافت اطلاعات</p>}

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
//                 to={item.to}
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
//   const news = useSuggestedNews();
//   const courses = useTopCourses();

//   const newsItems = toList(news.data).slice(0, 3).map((n) => ({
//     id: n.id,
//     title: n.title,
//     image: n.currentImageAddressTumb ?? n.currentImageAddress,
//     to: `/ArticlesNewsDetail/${n.id}`,
//   }));

//   const courseItems = toList(courses.data).slice(0, 3).map((c) => ({
//     id: c.courseId ?? c.id,
//     title: c.title,
//     image: c.tumbImageAddress,
//     to: `/courses/${c.courseId ?? c.id}`,
//   }));

//   return (
//     <aside className="flex flex-col gap-6">
//       <PostListCard
//         title="مطالب پیشنهادی"
//         caption="این مطالب هم میتونه برای‌تون جالب باشه"
//         items={newsItems}
//         isLoading={news.isLoading}
//         isError={news.isError}
//         linkText="مشاهده مطلب"
//       />

//       {/* پادکست: بعد از گرفتن endpoint مثل دو کارت بالا وصلش کن */}

//       <PostListCard
//         title="محبوب ترین دوره ها"
//         caption="گستره وسیعی از محبوب‌ترین دوره‌ها"
//         items={courseItems}
//         isLoading={courses.isLoading}
//         isError={courses.isError}
//         linkText="مشاهده دوره"
//         imageClassName="rounded-xl"
//       />
//     </aside>
//   );
// }