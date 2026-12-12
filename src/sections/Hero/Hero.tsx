
import Container from "../../components/ui/Container";
import HeroContent from "./HeroContent";

export default function Hero() {
  return (
    <section
      id="home"
      className="hero-section relative isolate flex min-h-[calc(100svh-80px)] items-center justify-center overflow-hidden bg-white"
    >
      {/* Animated background orbs */}
      <div className="hero-orb hero-orb-one" />
      <div className="hero-orb hero-orb-two" />
      <div className="hero-orb hero-orb-three" />

      {/* Subtle background texture */}
      <div className="hero-grid pointer-events-none absolute inset-0 -z-10" />

      <Container className="relative z-10 flex justify-center py-20 sm:py-24 lg:py-28">
        <div className="w-full max-w-262.5">
          <HeroContent />
        </div>
      </Container>
    </section>
  );
}
