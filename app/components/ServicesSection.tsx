/* eslint-disable @next/next/no-img-element */
import Shuffle from '@/components/Shuffle';
import BlurText from "@/components/BlurText";

export default function ServicesSection({ sectionRef }: { sectionRef: React.RefObject<HTMLDivElement> }) {
  return (
    <section ref={sectionRef} className="relative h-screen w-full bg-[#060010] flex items-center justify-center">
      <div className="relative z-10 flex flex-col items-center justify-center w-full h-full px-20 text-center">
        <Shuffle
          className="font-press-start text-5xl mb-4"
          text="Our Services"
          shuffleDirection="right"
          duration={0.35}
          animationMode="evenodd"
          shuffleTimes={1}
          ease="power3.out"
          stagger={0.03}
          threshold={0.1}
          triggerOnce={true}
          triggerOnHover={true}
          respectReducedMotion={true} onShuffleComplete={undefined} colorFrom={undefined} colorTo={undefined}
        />
        <BlurText
          text={`We offer a variety of services to help you create amazing web experiences.
          From component design to full-stack development, we have you covered.`}
          delay={150}
          animateBy="words"
          direction="top"
          onAnimationComplete={undefined}
          className="text-2xl mb-8" animationFrom={undefined} animationTo={undefined}
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Web Design</h3>
            <p>We create beautiful and functional websites that are a joy to use.</p>
          </div>
          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Component Library</h3>
            <p>We build custom component libraries to streamline your development process.</p>
          </div>
          <div className="bg-gray-800 bg-opacity-50 p-8 rounded-lg">
            <h3 className="text-2xl font-bold mb-4">Full-Stack Development</h3>
            <p>We provide end-to-end development services to bring your ideas to life.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
