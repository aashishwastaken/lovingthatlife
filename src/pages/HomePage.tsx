import { motion } from 'framer-motion';
import { EcosystemSection } from '../components/EcosystemSection';
import { FeaturedAppSection } from '../components/FeaturedAppSection';
import { HeroSection } from '../components/HeroSection';
import { MetricsStrip } from '../components/MetricsStrip';
import { PlatformsAndBannerSection } from '../components/PlatformsAndBannerSection';

interface HomePageProps {
  onOpenWaitlist: (appName?: string) => void;
}

export function HomePage({ onOpenWaitlist }: HomePageProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <HeroSection onOpenWaitlist={() => onOpenWaitlist('Health Tracker')} />
      <FeaturedAppSection />
      <EcosystemSection onOpenWaitlist={onOpenWaitlist} />
      <MetricsStrip />
      <PlatformsAndBannerSection onOpenWaitlist={onOpenWaitlist} />
    </motion.div>
  );
}
