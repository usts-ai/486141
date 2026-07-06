import { useState } from 'react';
import AgeGate from '../components/AgeGate';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import BattleArena from '../components/BattleArena';
import GiftPanel from '../components/GiftPanel';
import ChatPreview from '../components/ChatPreview';
import LiveGrid from '../components/LiveGrid';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';

export default function BattleHomePage() {
  const [ageVerified, setAgeVerified] = useState(false);
  const [showAgeGate, setShowAgeGate] = useState(true);

  const handleConfirm = () => {
    setAgeVerified(true);
    setShowAgeGate(false);
  };

  const handleDecline = () => {
    window.location.href = 'https://www.google.com';
  };

  if (!ageVerified && !showAgeGate) {
    return null;
  }

  return (
    <div
      className="min-h-screen text-white"
      style={{ background: '#0a0a0f' }}
    >
      <AgeGate visible={showAgeGate} onConfirm={handleConfirm} onDecline={handleDecline} />
      {ageVerified && (
        <>
          <Header />
          <main>
            <HeroSection />
            <BattleArena />
            <FeaturesSection />
            <GiftPanel />
            <ChatPreview />
            <LiveGrid />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
