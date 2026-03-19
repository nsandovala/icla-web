type SectionTitleProps = {
    kicker?: string;
    title: string;
    copy?: string;
};

export default function SectionTitle({ kicker, title, copy }: SectionTitleProps) {
    return (
        <div style={{ marginBottom: 44 }}>
            {kicker && <span className="section-kicker">{kicker}</span>}
            <h2 className="section-title">{title}</h2>
            {copy && <p className="section-copy">{copy}</p>}
        </div>
    );
}