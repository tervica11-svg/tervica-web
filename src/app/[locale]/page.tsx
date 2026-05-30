import { HeroSection } from '@/components/sections/HeroSection'
import { CinematicStrip } from '@/components/sections/CinematicStrip'
import { SystemSection } from '@/components/sections/SystemSection'
import { StressorsSection } from '@/components/sections/StressorsSection'
import { ObjektanalyseTeaser } from '@/components/sections/ObjektanalyseTeaser'
import { WissenschaftSection } from '@/components/sections/WissenschaftSection'
import { ProdukteSection } from '@/components/sections/ProdukteSection'
import { PartnerSection } from '@/components/sections/PartnerSection'

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <CinematicStrip />
      <SystemSection />
      <StressorsSection />
      <ObjektanalyseTeaser />
      <WissenschaftSection />
      <ProdukteSection />
      <PartnerSection />
    </>
  )
}
