/* eslint-disable @next/next/no-img-element */
import LiquidEther from "@/components/LiquidEther";
import Shuffle from '@/components/Shuffle';
import BlurText from "@/components/BlurText";
import ArrowDown from "./ArrowDown";

export default function HeroSection() {
  const handleScroll = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative h-screen w-full bg-[#060010]">
      <div className="absolute inset-0">
        <LiquidEther
          colors={[ '#5227FF', '#FF9FFC', '#B19EEF' ]}
          mouseForce={20}
          cursorSize={100}
          isViscous={false}
          viscous={30}
          iterationsViscous={32}
          iterationsPoisson={32}
          resolution={0.5}
          isBounce={false}
          autoDemo={true}
          autoSpeed={0.5}
          autoIntensity={2.2}
          takeoverDuration={0.25}
          autoResumeDelay={3000}
          autoRampDuration={0.6}
        />
      </div>
      <div className="relative z-10 flex flex-row items-center justify-between w-full h-full px-20">
        <div className="flex flex-col items-start">
          <div>
          <Shuffle
            className="font-press-start"
            text="Gabriel studios"
            shuffleDirection="right"
            duration={0.35}
            animationMode="evenodd"
            shuffleTimes={1}
            ease="power3.out"
            stagger={0.03}
            threshold={0.1}
            triggerOnce={true}
            triggerOnHover={true}
            respectReducedMotion={true} onShuffleComplete={undefined} colorFrom={undefined} colorTo={undefined}        />
          </div>
          <BlurText
            text={`Isn't this so cool?! replace this text  replace this text  replace this text \n replace this text  replace this text  replace this text \n replace this text  replace this text  replace this text`}
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={undefined}
            className="text-2xl mb-8" animationFrom={undefined} animationTo={undefined}            />
        </div>
        <div className="">
          <img className="" src="https://landingfoliocom.imgix.net/store/collection/dusk/images/hero/1/3d-illustration.png" alt="" />
        </div>
      </div>
      <ArrowDown onClick={handleScroll} />
    </section>
  );
}
