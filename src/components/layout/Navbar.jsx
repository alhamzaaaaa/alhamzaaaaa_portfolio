"use client";

import Container from "@/components/ui/Container";
import GlassSurface from "@/components/GlassSurface";
import GooeyNav from "@/components/GooeyNav";
import { usePathname, useRouter } from "next/navigation";

import {
    House,
    UserRound,
    Code2,
    BriefcaseBusiness,
    FolderKanban,
    Mail,
} from "lucide-react";

import { navigationItems } from "@/data/navigation";

export default function Navbar() {
    const pathname = usePathname();
    const router = useRouter();

    const navigationIcons = {
        "/": <House size={16} />,
        "/about": <UserRound size={16} />,
        "/skills": <Code2 size={16} />,
        "/experience": <BriefcaseBusiness size={16} />,
        "/projects": <FolderKanban size={16} />,
        "/contact": <Mail size={16} />,
    };

    const activeIndex = Math.max(
        0,
        navigationItems.findIndex((item) => item.href === pathname)
    );

    const handleNavigation = (index, item) => {
        if (item?.href && item.href !== pathname) {
            router.push(item.href);
        }
    };

    return (
        <header className="fixed left-1/2 top-3 z-50 w-[calc(100%-1rem)] max-w-3xl -translate-x-1/2 sm:top-4 sm:w-[calc(100%-2rem)]">
            <Container size="wide">
                <GlassSurface
                    width="100%"
                    height={58}
                    borderRadius={40}
                    borderWidth={0.07}
                    brightness={60}
                    opacity={0.96}
                    blur={2}
                    displace={5}
                    backgroundOpacity={0.05}
                    saturation={1.5}
                    distortionScale={-180}
                    redOffset={0}
                    greenOffset={10}
                    blueOffset={20}
                    refraction
                    renderer="auto"
                    className="w-full"
                >
                    <div className="flex h-full w-full items-center justify-start overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:justify-center sm:overflow-x-hidden">
                        <GooeyNav
                            items={navigationItems.map((item) => ({
                                ...item,
                                icon: navigationIcons[item.href],
                            }))}
                            activeIndex={activeIndex}
                            onChange={handleNavigation}
                            theme="dark"
                            color="#f4f4f5"
                            size="sm"
                            frame={false}
                            animationTime={750}
                            particleCount={15}
                            timeVariance={350}
                            spread={34}
                            gooeyness={0.7}
                            wobble={0.5}
                            hoverEffect={true}
                            className="navbar-gooey mx-0 w-max min-w-max"
                        />
                    </div>
                </GlassSurface>
            </Container>
        </header>
    );
}