import { NavigationShell } from "@/components/layout/NavigationShell";
import { HeroSection } from "@/components/home/HeroSection";
import { SelectedProjectsSection } from "@/components/home/SelectedProjectsSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { AboutBrandsSection } from "@/components/home/AboutBrandsSection";
import { BlogSection } from "@/components/home/BlogSection";
import { Footer } from "@/components/layout/Footer";
import {
  getProfile,
  getProjects,
  getServices,
  getBlogPosts,
} from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function HomePage() {
  const [profile, projects, services, blogPosts] = await Promise.all([
    getProfile(),
    getProjects(),
    getServices(),
    getBlogPosts(true),
  ]);

  return (
    <>
      <NavigationShell />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="google-main">
            <HeroSection
              headlineLine1={profile?.headline_line1}
              headlineLine2={profile?.headline_line2}
              statusText={profile?.status_text}
              subheadline={profile?.subheadline}
              email={profile?.email}
              githubUrl={profile?.github_url}
              avatarUrl={profile?.avatar_url}
            />
            <SelectedProjectsSection projects={projects} />
            <ServicesSection services={services} />
            <AboutBrandsSection />
            <BlogSection posts={blogPosts} />
          </main>
          <Footer profile={profile} />
        </div>
      </div>
    </>
  );
}
