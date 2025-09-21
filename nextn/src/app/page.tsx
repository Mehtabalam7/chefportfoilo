import Hero from '@/components/sections/hero';
import About from '@/components/sections/about';
import Portfolio from '@/components/sections/portfolio';
import Experience from '@/components/sections/experience';
import Expertise from '@/components/sections/expertise';

export default async function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Expertise />
      <Portfolio />
    </>
  );
}
