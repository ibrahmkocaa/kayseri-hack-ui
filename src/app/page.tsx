import { Hero } from "@/components/sections/hero";
import { Stats } from "@/components/sections/stats";
import { Themes } from "@/components/sections/themes";
import { Prizes } from "@/components/sections/prizes";
import { Timeline } from "@/components/sections/timeline";
import { Jury } from "@/components/sections/jury";
import { RegisterCTA } from "@/components/sections/register-cta";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <Themes />
      <Prizes />
      <Timeline />
      <Jury />
      <RegisterCTA />
    </>
  );
}
