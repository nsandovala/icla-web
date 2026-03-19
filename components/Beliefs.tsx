import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

const beliefs = [
    {
        icon: "📖",
        title: "La Palabra de Dios",
        text: "Creemos que la Biblia es la Palabra revelada e inspirada por Dios, nuestra guía de fe y conducta.",
    },
    {
        icon: "✝️",
        title: "Salvación en Cristo",
        text: "Creemos que solo a través de Jesucristo somos reconciliados con el Padre y recibimos vida eterna.",
    },
    {
        icon: "🕊️",
        title: "El Espíritu Santo",
        text: "Creemos en la obra del Espíritu Santo que guía, consuela y fortalece a cada creyente.",
    },
    {
        icon: "🏠",
        title: "La familia",
        text: "Creemos en la familia tal como Dios la diseñó: un pilar de amor, respeto y formación.",
    },
    {
        icon: "🤝",
        title: "Comunidad y servicio",
        text: "Creemos que la iglesia es el cuerpo de Cristo llamado a servir con amor al prójimo.",
    },
    {
        icon: "🌅",
        title: "Esperanza viva",
        text: "Creemos en la segunda venida de Cristo y en la esperanza de un futuro junto a Él.",
    },
];

export default function Beliefs() {
    return (
        <section
            className="section"
            id="creencias"
            style={{ position: "relative" }}
        >
            <div className="section-glow" />

            <div className="container-main">
                <SectionTitle
                    kicker="Nuestra fe"
                    title="Lo que creemos"
                    copy="Los pilares de nuestra fe nos sostienen como comunidad y guían cada aspecto de nuestra vida."
                />

                <div className="grid-cards grid-cards-3 card-group">
                    {beliefs.map((b, index) => (
                        <Reveal key={b.title} delay={index * 0.06}>
                            <article
                                className="glass belief-card"
                                style={{
                                    padding: "36px 28px 32px",
                                    minHeight: 280,
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "flex-start",
                                }}
                            >
                                <span
                                    style={{
                                        fontSize: "1.6rem",
                                        display: "block",
                                        marginBottom: 16,
                                        filter: "saturate(0.78)",
                                    }}
                                    role="img"
                                    aria-label={b.title}
                                >
                                    {b.icon}
                                </span>

                                <h3
                                    style={{
                                        fontSize: "1.06rem",
                                        fontWeight: 700,
                                        margin: "0 0 12px",
                                        color: "var(--text)",
                                        letterSpacing: "-0.012em",
                                        lineHeight: 1.25,
                                    }}
                                >
                                    {b.title}
                                </h3>

                                <p
                                    style={{
                                        margin: 0,
                                        color: "var(--muted)",
                                        lineHeight: 1.75,
                                        fontSize: "0.94rem",
                                    }}
                                >
                                    {b.text}
                                </p>
                            </article>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}