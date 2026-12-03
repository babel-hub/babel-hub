import { useEffect, useRef, useState } from "react";

const QUESTION_WORDS = [
    { text: "¿Cuántas", highlight: false },
    { text: "horas", highlight: true },
    { text: "pierde", highlight: false },
    { text: "un", highlight: false },
    { text: "equipo", highlight: false },
    { text: "consolidando", highlight: false },
    { text: "datos", highlight: false },
    { text: "que", highlight: false },
    { text: "deberían", highlight: false },
    { text: "estar", highlight: false },
    { text: "listos", highlight: false },
    { text: "en", highlight: true },
    { text: "un", highlight: true },
    { text: "clic?", highlight: true },
];

export const MainQuestionSection = () => {
    const sectionRef = useRef<HTMLElement>(null);
    const [activeCount, setActiveCount] = useState(0);

    useEffect(() => {
        const section = sectionRef.current;
        if (!section) return;

        const handleScroll = () => {
            const rect = section.getBoundingClientRect();
            const vh = window.innerHeight;

            const entryProgress = Math.min(1, Math.max(0, (vh - rect.top) / (vh * 0.7)));
            section.style.setProperty("--section-radius", `${Math.round((1 - entryProgress) * 80)}px`);

            const scrollable = Math.max(1, rect.height - vh);
            const progress = Math.min(1, Math.max(0, -rect.top / scrollable));
            const nextCount = Math.round(progress * QUESTION_WORDS.length);
            setActiveCount((prev) => (prev === nextCount ? prev : nextCount));
        };

        window.addEventListener("scroll", handleScroll, { passive: true });
        handleScroll();

        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section
            className="main-question-section"
            id="main-question-section"
            ref={sectionRef}
        >
            <div className="main-question-sticky">
                <p id="main-question">
                    {QUESTION_WORDS.map((word, index) => {
                        const isActive = index < activeCount;
                        return (
                            <span
                                key={`${word.text}-${index}`}
                                className={`${isActive ? "is-active" : ""} ${
                                    word.highlight ? "is-highlighted" : ""
                                }`.trim()}
                            >
                                {word.text}
                                {index < QUESTION_WORDS.length - 1 ? " " : ""}
                            </span>
                        );
                    })}
                </p>
            </div>
        </section>
    );
};