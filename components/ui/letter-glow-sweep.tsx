export function getLetterDelay(index: number): number {
    return 1.1 + index * 0.08;
}

interface LetterGlowSweepProps {
    text: string;
    className?: string;
}

export function LetterGlowSweep({ text, className = '' }: LetterGlowSweepProps) {
    return (
        <span className={className}>
            {text.split('').map((letter, i) => (
                <span
                    key={i}
                    className="letter-glow-letter"
                    style={{ animationDelay: `${getLetterDelay(i)}s` }}
                >
                    {letter}
                </span>
            ))}
        </span>
    );
}
