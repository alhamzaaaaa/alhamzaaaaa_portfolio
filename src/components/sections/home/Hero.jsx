import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import BlurText from "@/components/BlurText";
import Lanyard from "@/components/Lanyard";
import TextType from "@/components/TextType";

export default function Hero() {
    return (
        <section
            id="home"
            className="flex min-h-screen w-full items-center px-4 pb-12 pt-24 sm:px-6 sm:pt-28 lg:px-8"
        >
            <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-2 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8">
                {/* Lanyard */}
                <div className="mx-auto flex h-[clamp(24rem,85vw,36rem)] w-full max-w-[28rem] items-center sm:h-[clamp(26rem,70vw,38rem)] sm:max-w-[32rem] lg:h-[clamp(34rem,55vw,48rem)] lg:max-w-[42rem]">
                    <Lanyard
                        frontImage="/images/front.jpeg"
                        backImage="/images/background.png"
                        orientation="portrait"
                        strapLength={typeof window !== "undefined" && window.innerWidth >= 1024 ? 0.65 : 0.65}
                        imageFit="cover"
                        cardColor="#ffffff"
                        finish="glossy"
                        cornerRadius={0.3}
                        size={0.55}
                        anchor="center"
                        strapImage="../../images/strap.jpg"
                        strapColor="#111111"
                        strapWidth={0.65}
                        metal="silver"
                        gravity={0.65}
                        damping={0.8}
                        elasticity={0}
                        breeze={1}
                        interactive={true}
                        intro={false}
                        className="h-full w-full"
                    />
                </div>

                {/* Hero Content */}
                <div className="flex w-full flex-col items-center justify-center text-center motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-1000 lg:items-start lg:text-left">

                    <TextType
                        text="Full Stack Developer | AI Automation Engineer"
                        typingSpeed={75}
                        pauseDuration={2000}
                        showCursor={true}
                        cursorCharacter="|"
                        loop={true}
                        className="mb-6 text-xs font-semibold uppercase text-[#E4E4EC] tracking-[0.16em] sm:text-sm sm:tracking-[0.22em]"
                    />

                    <BlurText
                        text="You're Welcome"
                        color="#F7F4D5"
                        trigger="view"
                        animateBy="letters"
                        direction="top"
                        delay={100}
                        className="max-w-full justify-center font-[family-name:var(--font-display-custom)] text-[clamp(2.5rem,6vw,6rem)] leading-[1.15] tracking-[-0.035em] lg:justify-start"
                    />

                    <p className="mt-4 font-[family-name:var(--font-body-custom)] text-2xl text-[var(--color-primary)] sm:text-4xl lg:text-5xl">
                        2+ Years of Experience
                    </p>

                    <p className="mt-6 max-w-2xl text-sm leading-7 text-[var(--color-muted)] sm:mt-8 sm:text-base sm:leading-8">
                        I build web applications and intelligent workflow automations that
                        make complex work simpler, clearer, and more reliable.
                    </p>

                    {/* Social Links */}
                    <div className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-10 sm:gap-4 lg:justify-start">

                        <a
                            href="https://linkedin.com/in/ameer-hamza-ansari-6260912b7"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-medium text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.13] hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] sm:min-h-12 sm:gap-3 sm:px-6 sm:py-3 sm:text-sm"
                        >
                            <FaLinkedinIn className="size-4 transition-transform duration-300 group-hover:scale-110 sm:size-[18px]" />
                            LinkedIn
                        </a>

                        <a
                            href="https://github.com/alhamzaaaaa"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.07] px-4 py-2 text-xs font-medium text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-xl transition-all duration-300 hover:border-white/30 hover:bg-white/[0.13] hover:shadow-[0_0_25px_rgba(255,255,255,0.08)] sm:min-h-12 sm:gap-3 sm:px-6 sm:py-3 sm:text-sm"
                        >
                            <FaGithub className="size-4 transition-transform duration-300 group-hover:scale-110 sm:size-[18px]" />
                            GitHub
                        </a>

                    </div>
                </div>
            </div>
        </section>
    );
}