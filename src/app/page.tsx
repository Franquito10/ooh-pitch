import { Hero } from "@/components/sections/Hero";
import { Problema } from "@/components/sections/Problema";
import { Mercado } from "@/components/sections/Mercado";
import { Solucion } from "@/components/sections/Solucion";
import { Modulos } from "@/components/sections/Modulos";
import { AntesDespues } from "@/components/sections/AntesDespues";
import { Diferencial } from "@/components/sections/Diferencial";
import { Roadmap } from "@/components/sections/Roadmap";
import { Stack } from "@/components/sections/Stack";
import { MiAporte } from "@/components/sections/MiAporte";
import { Vision } from "@/components/sections/Vision";
import { Footer } from "@/components/sections/Footer";
import { DotNav } from "@/components/DotNav";
import { ProgressBar } from "@/components/ProgressBar";

export default function Home() {
  return (
    <main className="relative">
      <ProgressBar />
      <DotNav />
      <Hero />
      <Problema />
      <Mercado />
      <Solucion />
      <Modulos />
      <AntesDespues />
      <Diferencial />
      <Roadmap />
      <Stack />
      <MiAporte />
      <Vision />
      <Footer />
    </main>
  );
}
