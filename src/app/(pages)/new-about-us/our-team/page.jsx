import React from 'react'
import HeaderLayout from '../careers/(reusable components)/HeaderLayout/HeaderLayout'
import { OurTeamHeaderData } from '../careers/(reusable components)/HeaderLayout/headerData'
import TeamGrid from './(components)/TeamSection/TeamGrid'
import { infoCardsData } from './(components)/TeamSection/teamData'
import AboutUsFooterLayout from './(layoutcomponents)/AboutUsFooterLayout' 

function page() {
  return (
    <div>
      <HeaderLayout data={OurTeamHeaderData} />
      <TeamGrid data={infoCardsData} />
      <AboutUsFooterLayout />
    </div>
  )
}

export default page
