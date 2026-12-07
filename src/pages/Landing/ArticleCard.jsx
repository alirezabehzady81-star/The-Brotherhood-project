// ArticlesSection.jsx
import { Link } from "react-router-dom";

const groupA = [
  {
    id: 1,
    title: "از کجا مشتری پیدا کنم؟ راه‌های پیدا کردن مشتری",
    img: "/src/img/Rectangle 41 (1).svg",
    to: "/ArticlesNews",
    wide: true,
  },
  {
    id: 4,
    title: "جذب مشتری با تبلیغات دهان به دهان",
    img: "/src/img/Rectangle 43.svg",
    to: "/ArticlesNews",
  },
  {
    id: 5,
    title: "ورود به دنیای آنلاین؛ راهی مطمئن برای افزایش فروش",
    img: "/src/img/Rectangle 42.svg",
    to: "/ArticlesNews",
  },
];

const groupB = [
  {
    id: 2,
    title: "بازاریابی حسی راهی ساده و کم هزینه برای افزایش فروش",
    img: "/src/img/Rectangle 38.svg",
    to: "/ArticlesNews",
  },
  {
    id: 3,
    title: "دنیای آنلاین؛ راهی برای افزایش فروش",
    img: "/src/img/Rectangle 37.svg",
    to: "/ArticlesNews",
  },
  {
    id: 6,
    title: "نیازهای مشتری را بشناسید تا درآمدتان بیشتر شود",
    img: "/src/img/Rectangle 40.svg",
    to: "/ArticlesNews",
    wide: true,
  },
];

function ArticleCard({ title, img, to, wide }) {
  return (
    <Link
      to={to}
      className={`group relative block overflow-hidden rounded-2xl shadow-sm ${
        wide ? "aspect-[2.6/1]" : "aspect-square"
      }`}
    >
      <img
        src={img}
        alt={title}
        className="absolute inset-0 h-full w-full object-cover transition duration-500
                   group-hover:scale-110 group-hover:blur-sm
                   group-focus-visible:scale-110 group-focus-visible:blur-sm"
      />

      <div
        className="absolute inset-0  from-black/70 via-black/20 to-transparent
                   opacity-0 transition-opacity duration-300
                   group-hover:opacity-100 group-focus-visible:opacity-100
                   [@media(hover:none)]:opacity-100"
      />

      <h3
        className="absolute inset-x-0 bottom-0 translate-y-full p-3 text-xs font-medium
                   leading-6 text-white opacity-0 transition-all duration-300 sm:text-sm
                   group-hover:translate-y-0 group-hover:opacity-100
                   group-focus-visible:translate-y-0 group-focus-visible:opacity-100
                   [@media(hover:none)]:translate-y-0 [@media(hover:none)]:opacity-100"
      >
        {title}
      </h3>
    </Link>
  );
}

export default function ArticlesSection() {
  return (
    <div dir="rtl" className=" px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 text-center">
        <h2 className="inline-flex items-center gap-2 text-xl font-bold text-gray-900 sm:text-2xl ">
          <span className="h-2.5 w-2.5 rounded-full bg-cyan-400" />
          اخبار و مقالات
        </h2>
        <p className="mt-2 text-xs text-gray-400 sm:text-sm">
          خودت رو با خبر کن !
        </p>
      </div>

      <div className="mx-auto grid max-w-3xl grid-cols-1 gap-3 md:grid-cols-2">
        <div className="flex flex-col gap-3">
          <ArticleCard {...groupA[0]} />
          <div className="grid grid-cols-2 gap-3">
            <ArticleCard {...groupA[1]} />
            <ArticleCard {...groupA[2]} />
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <div className="grid grid-cols-2 gap-3">
            <ArticleCard {...groupB[0]} />
            <ArticleCard {...groupB[1]} />
          </div>
          <ArticleCard {...groupB[2]} />
        </div>
      </div>

      <div className="mt-6 text-center">
        <Link
          to="/ArticlesNews"
          className="text-xs text-gray-400 transition hover:text-cyan-500 sm:text-sm"
        >
          مشاهده بیشتر ›
        </Link>
      </div>
    </div>
  );
}
