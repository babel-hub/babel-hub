import type { CSSProperties } from "react";

interface LandingImageProps {
    src?: string;
    alt: string;
    label?: string;
    className?: string;
    style?: CSSProperties;
    priority?: boolean;
}

export const LandingImage = ({
                                 src,
                                 alt,
                                 label,
                                 className,
                                 style,
                                 priority = false,
                             }: LandingImageProps) => {
    if (!src) {
        return (
            <div
                role="img"
                aria-label={alt}
                className={`landing-img-placeholder ${className ?? ""}`}
                style={style}
            >
                <span>{label ?? alt}</span>
            </div>
        );
    }

    return (
        <img
            src={src}
            alt={alt}
            className={className}
            style={style}
            loading={priority ? "eager" : "lazy"}
            decoding="async"
            fetchPriority={priority ? "high" : "auto"}
        />
    );
};