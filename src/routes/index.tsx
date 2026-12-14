import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/landing/about";
import { Cases } from "@/components/landing/cases";
import { Course } from "@/components/landing/course";
import { PageEffects } from "@/components/landing/effects";
import { Faq } from "@/components/landing/faq";
import { Finale } from "@/components/landing/finale";
import { Footer, WhatsAppFab } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { Hero } from "@/components/landing/hero";
import { Offers } from "@/components/landing/offers";
import { Reviews } from "@/components/landing/reviews";
import { Shoots } from "@/components/landing/shoots";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  return (
    <>
      <PageEffects />
      <Header />
      <main className="pb-24 md:pb-0">
        <Hero />
        <Offers />
        <Course />
        <Cases />
        <Shoots />
        <About />
        <Reviews />
        <Faq />
        <Finale />
      </main>
      <Footer />
      <WhatsAppFab />
    </>
  );
}
