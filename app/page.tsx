import Hero from "@/components/sections/Hero";
import Intro from "@/components/sections/Intro";
import BookShowcase from "@/components/sections/BookShowcase";
import AuthorSection from "@/components/sections/AuthorSection";
import ExploreSection from "@/components/sections/ExploreSection";
import VideosSection from "@/components/sections/VideosSection";
import InstagramSection from "@/components/sections/InstagramSection";
import JournalPreview from "@/components/sections/JournalPreview";
import NewsletterSection from "@/components/sections/NewsletterSection";
import Marquee from "@/components/ui/Marquee";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Marquee
        items={[
          "Summer of '94",
          "A novel by C. Wolfe",
          "Out now on Amazon",
          "Golden hour forever",
          "Letters from Cherie",
        ]}
        className="bg-ivory/60"
      />
      <Intro />
      <BookShowcase />
      <AuthorSection />
      <ExploreSection />
      <VideosSection />
      <InstagramSection />
      <JournalPreview />
      <NewsletterSection />
    </>
  );
}
