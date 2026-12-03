import { useEffect, useRef, useState } from "react";
import "./landing.css";
import { LandingNavbar } from "./components/LandingNavbar.tsx";
import { HeroSection } from "./components/HeroSection.tsx";
import { SolutionsSection } from "./components/SolutionsSection.tsx";
import { MainQuestionSection } from "./components/MainQuestionSection.tsx";
import { PlatformShowcaseSection } from "./components/PlatformShowcaseSection.tsx";
import { EcosystemTrackSection } from "./components/EcosystemTrackSection.tsx";
import { StorySection } from "./components/StorySection.tsx";
import { ModulesSection } from "./components/ModulesSection.tsx";
import { ContactSection } from "./components/ContactSection.tsx";
import { FaqSection } from "./components/FaqSection.tsx";
import { LandingFooter } from "./components/LandingFooter.tsx";

export const LandingPage = () => {
    const rootRef = useRef<HTMLDivElement>(null);
    const progressBarRef = useRef<HTMLDivElement>(null);
    const [isLoaded, setIsLoaded] = useState(false);

    useEffect(() => {
        const html = document.documentElement;
        const prevScrollBehavior = html.style.scrollBehavior;
        const prevScrollPadding = html.style.scrollPaddingTop;
        html.style.scrollBehavior = "smooth";
        html.style.scrollPaddingTop = "70px";

        const frameId = requestAnimationFrame(() => setIsLoaded(true));

        return () => {
            cancelAnimationFrame(frameId);
            html.style.scrollBehavior = prevScrollBehavior;
            html.style.scrollPaddingTop = prevScrollPadding;
        };
    }, []);

    useEffect(() => {
        const root = rootRef.current;
        const progressBar = progressBarRef.current;
        if (!root) return;

        const revealElements = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]"));
        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        observer.unobserve(entry.target);
                    }
                }
            },
            { threshold: 0.14 }
        );

        for (const el of revealElements) {
            observer.observe(el);
        }

        const updateProgress = () => {
            if (!progressBar) return;
            const maxScroll = Math.max(
                1,
                document.documentElement.scrollHeight - window.innerHeight
            );
            const ratio = Math.min(1, Math.max(0, window.scrollY / maxScroll));
            progressBar.style.transform = `scaleX(${ratio})`;
        };

        window.addEventListener("scroll", updateProgress, { passive: true });
        updateProgress();

        return () => {
            observer.disconnect();
            window.removeEventListener("scroll", updateProgress);
        };
    }, []);

    return (
        <div
            ref={rootRef}
            className={`babel-landing ${isLoaded ? "is-loaded" : ""}`}
        >
            <div id="scroll-progress-bar" ref={progressBarRef} aria-hidden="true" />

            <LandingNavbar />

            <main>
                <HeroSection />
                <SolutionsSection />
                <MainQuestionSection />
                <PlatformShowcaseSection />
                <EcosystemTrackSection />
                <StorySection />
                <ModulesSection />
                <ContactSection />
                <FaqSection />
            </main>

            <LandingFooter />
        </div>
    );
};

export default LandingPage;