import BlurText from "@/components/BlurText";
import PageContainer from "@/components/layout/PageContainer";
import SkillsGrid from "@/components/sections/skills/SkillsGrid";

export const metadata = {
    title: "Skills | Ameer Hamza",
    description:
        "Technologies and tools I use across full-stack development, AI engineering, and workflow automation.",
};

export default function SkillsPage() {
    return (
        <PageContainer>

            {/* Technical Skills */}
            <section className="w-full px-5 pt-32 pb-32 sm:px-8 lg:px-12">
                <div className="mx-auto w-full max-w-6xl">

                    {/* Section Heading */}
                    <div className="mb-14 text-center">
                        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.28em] text-[#B8A85D] sm:text-sm">
                            Technologies & Frameworks
                        </p>

                        <div className="flex justify-center">
                            <BlurText
                                text="My Technical Arsenal"
                                trigger="view"
                                animateBy="words"
                                direction="top"
                                delay={100}
                                color="#F7F4D5"
                                className="font-display text-xl leading-tight tracking-tight sm:text-2xl md:text-3xl lg:text-6xl"
                            />
                        </div>
                    </div>

                    {/* Skills Cards */}
                    <SkillsGrid />

                </div>
            </section>
        </PageContainer>
    );
}