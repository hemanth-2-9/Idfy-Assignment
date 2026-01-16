// src/app/(pages)/new-about-us/our-team/[slug]/page.jsx
import AboutUsTeamLayout from "../(components)/AboutUsTeamMemberLayout";
import { teamData } from "../(teamdata)/teamData";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return Object.keys(teamData).map((slug) => ({
    slug,
  }));
}

export default async function TeamMemberPage({ params }) {
    
  const resolvedParams = await params;
  const slug = resolvedParams.slug.toLowerCase();
  
  const member = teamData[slug];

  if (!member) {
    notFound();
  }
  
  return <AboutUsTeamLayout {...member} />;
}