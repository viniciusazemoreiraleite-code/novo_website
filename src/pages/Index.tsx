import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LoadingScreen } from "@/components/LoadingScreen";
import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { SelectedWorks } from "@/components/SelectedWorks";
import { Journal } from "@/components/Journal";
import { ExperienceAndTools } from "@/components/ExperienceAndTools";
import { Explorations } from "@/components/Explorations";
import { Stats } from "@/components/Stats";
import { ContactFooter } from "@/components/ContactFooter";

export function Index() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.45 }}
      className="min-h-screen w-full overflow-x-clip bg-bg text-text-primary"
    >
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <Navbar />

      <main>
        <Hero ready={!isLoading} />
        <SelectedWorks />
        <Journal />
        <ExperienceAndTools />
        <Explorations />
        <Stats />
      </main>

      <ContactFooter />
    </motion.div>
  );
  
}


export default Index;


