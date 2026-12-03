import TiltedCard from "@/components/TiltedCard";
import { skills } from "@/data/skills";

export default function SkillsGrid() {
  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
      {skills.map((category, index) => (
        <TiltedCard
          key={category.id}
          containerHeight="320px"
          containerWidth="100%"
          imageWidth="100%"
          imageHeight="100%"
          rotateAmplitude={8}
          scaleOnHover={1.03}
          glare={0.25}
          shadow={0.35}
          radius={20}
          showTooltip={false}
          introDelay={index * 100}
          className="w-full"
        >
          <div className="flex h-full w-full flex-col rounded-[20px] border border-white/10 bg-white/[0.045] p-7 backdrop-blur-xl">
            <div className="mb-7 flex items-center justify-between">
              <span className="text-xs tracking-[0.2em] text-white/40">
                EXPERTISE / 0{index + 1}
              </span>

              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.7)]" />
            </div>

            <h3 className="mb-3 text-2xl font-semibold tracking-tight text-white">
              {category.title}
            </h3>

            <p className="mb-7 text-sm leading-relaxed text-white/50">
              {category.description}
            </p>

            <div className="mt-auto flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <span
                  key={skill.name}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-2 text-xs text-white/75 transition-colors duration-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 hover:text-emerald-300"
                >
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        </TiltedCard>
      ))}
    </div>
  );
}