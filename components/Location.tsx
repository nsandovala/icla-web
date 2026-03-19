import SectionTitle from "./SectionTitle";

const socials = [
    {
        label: "Facebook",
        href: "https://www.facebook.com/iclavalparaiso",
    },
    {
        label: "YouTube",
        href: "#",
    },
    {
        label: "Instagram",
        href: "#",
    },
];

const mapsQuery =
    "https://www.google.com/maps?q=Emilio+Recabarren+390,+Valparaiso,+Chile&z=16&output=embed";

const mapsExternal =
    "https://www.google.com/maps/search/?api=1&query=Emilio+Recabarren+390,+Valparaiso,+Chile";

export default function Location() {
    return (
        <section
            className="section location-soft-glow"
            id="ubicacion"
            style={{ position: "relative" }}
        >
            <div className="section-glow" />

            <div className="container-main">
                <SectionTitle
                    kicker="Visítanos"
                    title="Encuéntranos"
                    copy="Estamos ubicados en el corazón de Valparaíso. Te esperamos con los brazos abiertos."
                />

                <div
                    style={{
                        display: "grid",
                        gap: 20,
                        gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 380px), 1fr))",
                        alignItems: "stretch",
                        position: "relative",
                        zIndex: 1,
                    }}
                >
                    <div
                        className="glass"
                        style={{
                            padding: "36px 30px",
                            display: "flex",
                            flexDirection: "column",
                            justifyContent: "center",
                            gap: 28,
                            minHeight: 300,
                        }}
                    >
                        <div>
                            <h3
                                style={{
                                    fontSize: "0.82rem",
                                    fontWeight: 700,
                                    margin: "0 0 10px",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.12em",
                                    background:
                                        "linear-gradient(135deg, #f0d98d 0%, #c9a227 70%, #a67f1e 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Dirección
                            </h3>

                            <p
                                style={{
                                    margin: 0,
                                    color: "var(--muted)",
                                    lineHeight: 1.8,
                                    fontSize: "0.95rem",
                                }}
                            >
                                Emilio Recabarren 390
                                <br />
                                Valparaíso, Chile
                            </p>
                        </div>

                        <div>
                            <h3
                                style={{
                                    fontSize: "0.82rem",
                                    fontWeight: 700,
                                    margin: "0 0 12px",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.12em",
                                    background:
                                        "linear-gradient(135deg, #f0d98d 0%, #c9a227 70%, #a67f1e 100%)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    backgroundClip: "text",
                                }}
                            >
                                Redes sociales
                            </h3>

                            <div
                                style={{
                                    display: "flex",
                                    gap: 10,
                                    flexWrap: "wrap",
                                }}
                            >
                                {socials.map((s) => (
                                    <a
                                        key={s.label}
                                        href={s.href}
                                        target="_blank"
                                        rel="noreferrer"
                                        className="btn-secondary"
                                        style={{
                                            padding: "10px 18px",
                                            fontSize: "0.82rem",
                                            minHeight: "unset",
                                        }}
                                    >
                                        {s.label}
                                    </a>
                                ))}
                            </div>
                        </div>

                        <div>
                            <a
                                href={mapsExternal}
                                target="_blank"
                                rel="noreferrer"
                                className="btn-primary"
                                style={{
                                    padding: "12px 20px",
                                    minHeight: "unset",
                                    fontSize: "0.86rem",
                                }}
                            >
                                Abrir en Google Maps
                            </a>
                        </div>
                    </div>

                    <div className="glass map-frame">
                        <iframe
                            title="Ubicación ICLA Valparaíso"
                            src={mapsQuery}
                            width="100%"
                            height="100%"
                            style={{
                                border: 0,
                                minHeight: 300,
                                display: "block",
                                filter:
                                    "invert(0.92) hue-rotate(180deg) brightness(0.74) contrast(1.14) saturate(0.34)",
                            }}
                            allowFullScreen
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
}