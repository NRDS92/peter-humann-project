
import ArtistStatement from "../components/sections/ArtistStatement";
import Collections from "../components/sections/Collections";
import Hero from "../components/sections/Hero";
import SelectedWorks from "../components/sections/SelectedWorks";
import ContactCTA from "../components/sections/ContactCTA";
import Testimonial from "../components/sections/Testimonials";
import StudioGrid from "../components/sections/StudioGrid";


export default function Home() {
  return (
    <>
        <Hero />
        <ArtistStatement />
        <Collections />
        <SelectedWorks />
        <ContactCTA />
        <Testimonial />
        <StudioGrid />
    </>
  )
}
