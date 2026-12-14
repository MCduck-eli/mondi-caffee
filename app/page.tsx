import { BurgerExperience } from "@/components/burger/burger-experience";
import { DrinksExperience } from "@/components/drinks/drinks-experience";
import { DrinksMenu } from "@/components/drinks/drinks-menu";
import { Experience } from "@/components/home/experience";
import { Philosophy } from "@/components/home/philosophy";
import { SignatureMenu } from "@/components/home/signature-menu";
import { Visit } from "@/components/home/visit";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <BurgerExperience />
        <Philosophy />
        <SignatureMenu />
        <DrinksExperience />
        <DrinksMenu />
        <Experience />
        <Visit />
      </main>
      <SiteFooter />
    </>
  );
}
