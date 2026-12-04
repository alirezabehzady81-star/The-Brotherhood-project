import { Link } from "react-router-dom";
import { FaTelegramPlane, FaInstagram, FaYoutube, FaLinkedinIn } from "react-icons/fa";

const linksA = [
  { to: "/courses", label: "دوره ها" },
  { to: "/ArticlesNews", label: "اخبار و مقالات" },
  { to: "/podcasts", label: "پادکست ها" },
  { to: "/contact", label: "تماس با ما" },
];

const linksB = [
  { to: "/teachers", label: "اساتید برتر" },
  { to: "/categories", label: "دسته بندی ها" },
  { to: "/services", label: "خدمات ما" },
  { to: "/Authentication", label: "ورود به حساب" },
];

const socials = [
  { href: "#", label: "تلگرام", Icon: FaTelegramPlane },
  { href: "#", label: "اینستاگرام", Icon: FaInstagram },
  { href: "#", label: "یوتیوب", Icon: FaYoutube },
  { href: "#", label: "لینکدین", Icon: FaLinkedinIn },
];

function LinkColumn({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((l) => (
        <li key={l.label} className="flex items-center gap-2">
          <span className="size-1 rounded-full bg-gray-400" />
          <Link to={l.to} className="text-[11px] text-gray-500 transition hover:text-teal-600">
            {l.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function Footer() {
  return (
    <footer dir="rtl" className="relative mt-10 w-full">
      <div className="relative bg-[#D9F4F4]">
        <div
          className="absolute left-1/2 top-0 hidden h-5 w-40 -translate-x-1/2 -translate-y-full bg-[#D9F4F4] md:block"
          style={{ clipPath: "polygon(0 100%, 20% 0, 80% 0, 100% 100%)" }}
        />

        <div className="mx-auto max-w-360 px-6 pb-8 pt-8 lg:px-24">
          <div className="flex justify-center">
            <div  className="flex items-center gap-2 text-3xl font-extrabold text-slate-900">
            <div className="flex w-33.5 h-12.5  ">
<img src="/src/img/logo.svg" alt="" className="" />
</div>
            </div>
          </div>

          <div className="mt-6 flex flex-col items-center gap-8 text-center md:flex-row md:items-start md:justify-between md:text-right">
            <div className="max-w-xs space-y-3">
              <p className="text-[11px] leading-6 text-slate-700">
                مجموعه آموزشی فلان فعالیت خود را از سال ۱۳۹۰ آغاز کرده است و امروز به
                یکی از بزرگترین کلونی برنامه نویسی شمال کشور تبدیل شده است
              </p>
              <div className="space-y-1">
                <p className="text-xs font-bold text-teal-800">ساری ، میدان خیزش ، جاده فرح آباد ، جنب مجتمع دنیای آرزو</p>
                <p dir="ltr" className="text-xs font-bold text-teal-800 md:text-right">
                  ۰۱۱ - ۳۳۳۳۲۰۰۰
                </p>
              </div>
            </div>

            <div className="flex flex-col items-center gap-4">
              <div
               
                className="rounded-full bg-[#01CEC9] px-8 py-2 text-xs font-bold text-white transition hover:bg-teal-500"
              >
                info@pazhooheshgah.ir
              </div>
              <div className="flex items-center gap-3">
                {socials.map(({ href, label, Icon }) => (
                  <Link
                    key={label}
                    to={href}
                    aria-label={label}
                    className="flex size-7 items-center justify-center rounded-full bg-teal-700 text-white transition hover:bg-teal-500"
                  >
                    <Icon className="size-3.5" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="flex flex-col items-center gap-6 sm:flex-row sm:items-start">
              <div className="flex gap-10 text-right">
                <LinkColumn items={linksA} />
                <LinkColumn items={linksB} />
              </div>
              <img
                src="/src/img/samandehi-ezgif 1.svg"
                alt="نماد اعتماد الکترونیکی"
                className="size-20 object-contain"
              />
            </div>
          </div>
        </div>
      </div>


      <div className="bg-teal-700 px-4 py-2.5 text-center">
        <p className="text-[11px] font-medium text-white">
          © کلیه حقوق این وب سایت متعلق به آموزشگاه فلان می باشد
        </p>
      </div>
    </footer>
  );
}