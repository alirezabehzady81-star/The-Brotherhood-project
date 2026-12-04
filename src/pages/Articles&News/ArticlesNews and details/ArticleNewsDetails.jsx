

import NewsCard from "./Card";
import { BigCard } from "./BigCard";
import ContentFooter from "./ContentFooter";
import Comment from "./Comment";
import RelatedCourses from "./CourseCard";
import Footer from "../../../components/partials/Footer/Footer";
import Header from "../../../components/partials/Header/Header";
import { useParams } from "react-router-dom";
import { GetArticleDetail } from "../../../services/ArticleNews/GetArticleDetail";

const courses = [
  { id: 1, title: "دوره تخصصی ترفند های طراحی فرانت اند", image: "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg", href: "" },
  { id: 2, title: "دوره تخصصی ترفند های طراحی فرانت اند", image: "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg", href: "" },
  { id: 3, title: "دوره تخصصی ترفند های طراحی فرانت اند", image: "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg", href: "" },
  { id: 4, title: "دوره تخصصی ترفند های طراحی فرانت اند", image: "/src/img/ff1800fa69286aff4819156512be6e0b2ffd22d9.jpg", href: "" },
];

const choice = [
  { id: 1, title: "همه چیز در مورد انگولار", image: "/src/img/f4e701a9a7f2a7fb0c9fd179bc58e1671a7757b9 (4).png", href: "" },
  { id: 2, title: "چگونه برای سایتمان پشتیبان بهتری باشیم ؟", image: "/src/img/5e73b9912271dcd8eb60c42cda58f1642e6503a8.jpg", href: "" },
  { id: 3, title: "چرا فیگما را انتخاب کنیم؟", image: "/src/img/fbbfaff3f58b4edefff1cdd827e82897ce1e29f8.png", href: "" },
];

export function ArticleNewsDetails() {
   const { id } = useParams();
  const { data, isLoading, isError } = GetArticleDetail(id);

  if (isLoading) return <p>در حال بارگذاری...</p>;
  if (isError) return <p>خطا در دریافت خبر</p>;

  const news = data?.detailsNewsDto;
  const comments = data?.commentDtos ?? [];


  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-[#F9F9F9]">
      <div className="w-full h-16 md:h-30 bg-[#F9F9F9]">
    <Header/>
      </div>

      <div
        dir="rtl"
        className="w-full max-w-312.5 mx-auto mt-6 md:mt-10 px-4 md:px-6 xl:px-0 bg-[#F9F9F9] flex flex-col lg:flex-row gap-6 pb-10"
      >

        <section className="w-full lg:flex-1 min-w-0 flex flex-col space-y-4">
          <NewsCard
      title={news?.title ?? news?.googleTitle}
      author={news?.addUserFullName}
      date={new Date(news?.insertDate).toLocaleDateString("fa-IR")}
      views={news?.currentView}
      link=""
    />
        <BigCard
  image={news?.currentImageAddress} describe={news?.describe}
    />
         <ContentFooter
  rating={news?.newsRate?.avg}
  rateCount={news?.newsRate?.count}
  likeCount={news?.currentLikeCount}
  dislikeCount={news?.currentDissLikeCount}
/>
<Comment comments={comments} />
        </section>


        <section className="w-full lg:w-119.75 lg:shrink-0 h-fit flex flex-col gap-4">
          <div className="w-full rounded-[10px] rounded-tl-[40px] md:rounded-tl-[66px] bg-gradient-to-red from-[#E48900] from-50% to-[#01CEC9] to-75% p-2.5 sm:px-5 sm:py-2.5 font-medium text-white">
            <img
              src="/src/img/5d93e8727f023368593e6eaee700ca9a187b7367 (1).jpg"
              alt=""
              className="w-full h-auto aspect-457/306 object-cover rounded-[10px] rounded-tl-[40px] md:rounded-tl-[66px]"
            />
          </div>

          <RelatedCourses courses={courses} />
          <RelatedCourses courses={choice} />
        </section>
      
      </div>
        <div className="">
    <Footer/>

      </div>
    </div>
  );
}