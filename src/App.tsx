/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ProblemSolutionSection } from './components/ProblemSolutionSection';
import { JourneyTimelineSection } from './components/JourneyTimelineSection';
import { GlanceDashboardSection } from './components/GlanceDashboardSection';
import { MissionVisionSection } from './components/MissionVisionSection';
import { EcosystemHubSection } from './components/EcosystemHubSection';
import { LifecycleSection } from './components/LifecycleSection';
import { BusinessModelSection } from './components/BusinessModelSection';
import { ClientsLeadershipSection } from './components/ClientsLeadershipSection';
import { ExpoGallerySection } from './components/ExpoGallerySection';
import { SocialAndLocationsSection } from './components/SocialAndLocationsSection';
import { FinalCtaAndModal } from './components/FinalCtaAndModal';

export default function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#182B3A]">
      <Navbar onOpenContact={() => setContactOpen(true)} />
      <main className="flex-1">
        <HeroSection />
        <ProblemSolutionSection />
        <JourneyTimelineSection />
        <GlanceDashboardSection />
        <MissionVisionSection />
        <EcosystemHubSection />
        <LifecycleSection />
        <BusinessModelSection />
        <ClientsLeadershipSection />
        <ExpoGallerySection />
        <SocialAndLocationsSection />
        <FinalCtaAndModal
          contactOpen={contactOpen}
          onOpenContact={() => setContactOpen(true)}
          onCloseContact={() => setContactOpen(false)}
        />
      </main>
    </div>
  );
}
