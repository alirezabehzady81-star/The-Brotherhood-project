// import React from 'react'

import Footer from "../../components/partials/Footer/Footer";
import Header from "../../components/partials/Header/Header";
import ArticlesSection from "./ArticleCard";
import FavoritesContent from "./FavoritesContent";
import { HeaderContent } from "./HeaderContent";
import LearningContent from "./LearningContent";
import Services from "./services";
import TeacherContent from "./Teacher";


const Landing = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F7F7F7] overflow-x-hidden">
      <div className="w-full h-16 md:h-30">
        <Header/>
      </div>
      <HeaderContent />
      <FavoritesContent />
      <LearningContent />
      <TeacherContent />
      <Services/>
      <ArticlesSection />
      <Footer/>
    </div>
  );
};

export { Landing };