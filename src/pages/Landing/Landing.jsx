// import React from 'react'

import ArticlesSection from "./ArticleCard";
import FavoritesContent from "./FavoritesContent";
import { HeaderContent } from "./HeaderContent";
import LearningContent from "./LearningContent";
import Services from "./services";
import TeacherContent from "./Teacher";


const Landing = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-[#F7F7F7] overflow-x-hidden">
  
      <HeaderContent />
      <FavoritesContent />
      <LearningContent />
      <TeacherContent />
      <Services/>
      <ArticlesSection />
   
    </div>
  );
};

export { Landing };