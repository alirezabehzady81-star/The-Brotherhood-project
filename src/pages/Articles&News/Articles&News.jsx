import PaginationBasic from "./Pagination";
import { WithAvatar } from "./WithAvatar";


import { useDispatch, useSelector } from "react-redux";
import { setRowsOfPage } from "../../redux/reducer/article.reducer";
import SelectProduct from "./Select";
import { HeaderContent } from "./HeaderContent";
import Header from "../../components/partials/Header/Header";

import Podcasts from "./Podcasts";
import SuggestedPosts from "./suggestedPosts";
import Courses from "./Courses";
import Footer from "../../components/partials/Footer/Footer";


const ArticlesNews = () => {
  const dispatch = useDispatch();
  const { params } = useSelector((state) => state.article);

  return (
    <div className="w-full min-h-screen overflow-x-hidden bg-[#f9f9f9]">
      <div className="w-full h-16 md:h-30">
<Header/>


      </div>
      <HeaderContent />

      <section>
        <div className="mt-10 md:mt-20 w-full max-w-360 mx-auto flex flex-col lg:flex-row gap-6 p-4 md:p-6 bg-[#f9f9f9]">
          <div className="w-full lg:w-74.5 lg:shrink-0 h-fit p-4 md:p-6 bg-white order-2 lg:order-1">
           
                 <aside className="flex flex-col gap-6">
              
             <SuggestedPosts/>
             
             <Podcasts/>
             
             <Courses/>
             
                 </aside>
 
          </div>

          <div className="w-full lg:flex-1 min-w-0 max-w-230.75 mx-auto flex flex-col order-1 lg:order-2">
            <div
              dir="rtl"
              className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4"
            >
              <h2 className="text-[#005351] text-xl sm:text-2xl md:text-[27px] font-bold">
                جدیدترین اخبار و مقالات
              </h2>
              <SelectProduct
                value={params.RowsOfPage}
                onChange={(newLimit) => dispatch(setRowsOfPage(newLimit))}
              />
            </div>

            <WithAvatar />

            <div className="mt-2.5 flex justify-center overflow-x-auto">
              <PaginationBasic />
            </div>
          </div>
        </div>
      </section>

      <div className="">
    <Footer/>

      </div>
    </div>
  );
};

export default ArticlesNews;
