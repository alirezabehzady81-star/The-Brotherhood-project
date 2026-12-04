const services = [
  { id: 1, img: "/src/img/services item1.svg", alt: "مشاوره" },
  { id: 2, img: "/src/img/services item2.svg", alt: "فرصت های شغلی" },
  { id: 3, img: "/src/img/services item3.svg", alt: "مدرک معتبر" },
  { id: 4, img: "/src/img/services item4.svg", alt: "مشاوره" },
];

export default function Services() {
  return (
    <section dir="rtl" className="w-full px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-6xl">
        <div className="text-center">
          <h2 className="inline-flex items-center gap-2 text-2xl font-extrabold text-gray-900 sm:text-3xl">
            خدمات ما
            <span className="h-2.5 w-2.5 rounded-full bg-[#01CEC9]" />
          </h2>
          <p className="mt-3 text-xs text-gray-400 sm:text-sm">
            مجموعه ای از تمام آنچه شما نیاز دارید
          </p>
        </div>

        <div className="mx-auto mt-10 grid grid-cols-2 gap-y-8 lg:mt-16 lg:max-w-[960px] lg:grid-cols-4 lg:pb-48">
          {services.map((item, i) => (
            <div
              key={item.id}
              className={`flex justify-center ${
                i % 2 === 1 ? "lg:translate-y-48" : ""
              }`}
            >
              <img
                src={item.img}
                alt={item.alt}
                className="h-auto w-[130px] sm:w-[139px]"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}