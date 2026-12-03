import BlurText from "@/components/BlurText";
import PageContainer from "@/components/layout/PageContainer";
import TiltedCard from "@/components/TiltedCard";


export default function AboutPage() {
    return (
        <PageContainer>
            <section className="flex min-h-screen w-full flex-col items-center justify-center px-5 pb-24 pt-32 sm:px-8 lg:px-12">

                <div className="mx-auto flex w-full max-w-full flex-col items-center text-center">

                    {/* Section Label */}
                    <p className="mb-7 text-xs font-semibold uppercase tracking-[0.28em] text-[#B8A85D] sm:text-sm">
                        Get to know me
                    </p>

                    {/* Main Heading */}
                    <BlurText
                        text="A little about me."
                        trigger="view"
                        animateBy="words"
                        direction="top"
                        delay={120}
                        color="#F7F4D5"
                        fromColor="#B8A85D"
                        className="w-max max-w-none whitespace-nowrap font-[family-name:var(--font-display-custom)] text-[clamp(1.4rem,6vw,3.8rem)] leading-tight tracking-[-0.04em]"
                    />

                    {/* Introduction */}
                    <div className="mt-10 w-full font-semibold max-w-3xl space-y-6 text-justify text-sm leading-8 text-[#F7F4D5]/75 sm:text-base sm:leading-9">

                        <p>
                            I'm a Full Stack Engineer and AI Automation Engineer
                            who enjoys building thoughtful digital products and
                            intelligent systems. I work across the stack, from
                            creating intuitive user experiences and developing
                            backend architectures to connecting AI with practical
                            business workflows.
                        </p>

                        <p>
                            For me, engineering is more than writing code. It's
                            about understanding problems, exploring better
                            approaches, and building solutions that are useful,
                            reliable, and easy to work with.
                        </p>

                        <p>
                            I value continuous learning, clear communication,
                            and taking ownership of the work I do. I'm particularly
                            interested in the intersection of software engineering,
                            automation, and AI.
                        </p>

                    </div>
                </div>
            </section>

            <section className="w-full px-5 pb-32 sm:px-8 lg:px-12">
                <div className="mx-auto w-full max-w-5xl">

                    {/* Section Heading */}
                    <div className="mb-14 text-center">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#B8A85D] sm:text-sm">
                            Areas of Focus
                        </p>

                        <div className="flex justify-center">
                            <BlurText
                                text="What I Do"
                                trigger="view"
                                animateBy="words"
                                direction="top"
                                delay={100}
                                color="#F7F4D5"
                                className="font-display text-4xl leading-tight tracking-tight sm:text-4xl lg:text-6xl"
                            />
                        </div>
                    </div>

                    {/* Focus Areas */}
                    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">

                        {/* Full Stack Engineering */}
                        <TiltedCard
                            containerWidth="100%"
                            containerHeight="320px"
                            imageWidth="100%"
                            imageHeight="100%"
                            rotateAmplitude={10}
                            scaleOnHover={1.10}
                            glare={2.00}
                            shadow={0.25}
                            smoothness={4}
                            showTooltip={false}
                            intro={true}
                            className="w-full border-none"
                        >
                            <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.13] via-white/[0.055] to-white/[0.025] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_12px_40px_rgba(0,0,0,0.15)] backdrop-blur-8xl sm:p-9">
                                <span className="mb-7 block text-sm font-medium tracking-widest text-[#B8A85D]">
                                    01 / ENGINEERING
                                </span>

                                <h3 className="mb-5 text-2xl font-semibold tracking-tight text-[#F7F4D5] sm:text-3xl">
                                    Full Stack Development
                                </h3>

                                <p className="text-justify text-sm leading-8 text-[#F7F4D5]/70 sm:text-base">
                                    I build responsive web applications and scalable backend
                                    systems, focusing on clean architecture, reliable APIs,
                                    database design, and intuitive user experiences.
                                </p>
                            </div>
                        </TiltedCard>

                        {/* AI Automation */}
                        <TiltedCard
                            containerWidth="100%"
                            containerHeight="320px"
                            imageWidth="100%"
                            imageHeight="100%"
                            rotateAmplitude={10}
                            scaleOnHover={1.10}
                            glare={2.00}
                            shadow={0.25}
                            smoothness={4}
                            showTooltip={false}
                            intro={true}
                            className="w-full border-none"
                        >
                            <div className="relative flex h-full w-full flex-col overflow-hidden rounded-3xl bg-gradient-to-br from-white/[0.13] via-white/[0.055] to-white/[0.025] p-7 shadow-[inset_0_1px_1px_rgba(255,255,255,0.2),0_12px_40px_rgba(0,0,0,0.15)] backdrop-blur-8xl sm:p-9">
                                <span className="mb-7 block text-sm font-medium tracking-widest text-[#B8A85D]">
                                    02 / AUTOMATION
                                </span>

                                <h3 className="mb-5 text-2xl font-semibold tracking-tight text-[#F7F4D5] sm:text-3xl">
                                    AI & Workflow Automation
                                </h3>

                                <p className="text-justify text-sm leading-8 text-[#F7F4D5]/70 sm:text-base">
                                    I design intelligent workflows that connect applications,
                                    automate repetitive processes, and integrate AI-powered
                                    capabilities into practical business operations.
                                </p>

                            </div>
                        </TiltedCard>
                    </div>
                </div>
            </section>
            {/* <section className="w-full">
                <div className="mb-4 text-center">
                    <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#B8A85D] sm:text-sm">
                        WHAT I BRING
                    </p>

                    <div className="flex justify-center">
                        <BlurText
                            text="Not just writing code."
                            trigger="view"
                            animateBy="words"
                            direction="top"
                            delay={100}
                            color="#F7F4D5"
                            className="font-display text-xl leading-tight tracking-tight sm:text-4xl lg:text-6xl"
                        />
                    </div>

                </div>

            </section> */}

        </PageContainer>
    );
}