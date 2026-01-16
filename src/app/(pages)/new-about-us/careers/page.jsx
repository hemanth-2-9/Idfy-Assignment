import React from "react";
import HeaderLayout from "./(reusable components)/HeaderLayout/HeaderLayout";
import LatestJobCards from "./(reusable components)/latestJobCards/LatestJobCards";
import CategoryGrid from "./(reusable components)/CategoriesSection/CategoryGrid";
import { careersHeaderData } from "./(reusable components)/HeaderLayout/headerData";
import AboutUsFooterLayout from "../our-team/(layoutcomponents)/AboutUsFooterLayout";

function page() {
  return (
    <div>
      <HeaderLayout data={careersHeaderData}/>
      <LatestJobCards />
      <CategoryGrid />
      <AboutUsFooterLayout />
    </div>
  );
}

export default page;
