import Link from "next/link";

export default function Hero() {
    return (
        <section
            style={{
                minHeight: "90vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                overflow: "hidden",
                padding: "84px 0 52px",
            }}
        >
            {/* atmospheric layers */}
            <div className="hero-glow" />
            <div className="hero-glow-secondary" />
            <div className="hero-iridescence" />
            <div className="hero-crystal" />
            <div className="hero-vignette" />

            {/* subtle central aura */}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(ellipse 84% 54% at 50% 40%, rgba(201,162,39,0.05) 0%, transparent 64%)",
                    pointerEvents: "none",
                    zIndex: 0,
                }}
            />

            {/* horizon line */}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    bottom: 0,
                    left: 0,
                    right: 0,
                    height: 1,
                    background:
                        "linear-gradient(90deg, transparent 6%, rgba(201,162,39,0.11) 50%, transparent 94%)",
                    zIndex: 0,
                }}
            />

            <div
                className="container-main animate-fade-up"
                style={{
                    textAlign: "center",
                    position: "relative",
                    zIndex: 2,
                }}
            >
                {/* central highlight halo */}
                <div
                    aria-hidden
                    style={{
                        position: "absolute",
                        left: "50%",
                        top: "42%",
                        transform: "translate(-50%, -50%)",
                        width: 420,
                        height: 220,
                        background:
                            "radial-gradient(ellipse, rgba(201,162,39,0.08) 0%, transparent 72%)",
                        filter: "blur(28px)",
                        pointerEvents: "none",
                        zIndex: -1,
                    }}
                />

                <div
                    className="accent-line"
                    style={{
                        margin: "0 auto 22px",
                        opacity: 0.95,
                    }}
                />

                <span className="section-kicker">
                    Iglesia de Cristo Latinoamericana
                </span>

                <h1
                    className="gold-title"
                    style={{
                        fontSize: "clamp(3.2rem, 7vw, 5.8rem)",
                        fontWeight: 700,
                        lineHeight: 0.96,
                        letterSpacing: "-0.055em",
                        margin: "14px 0 22px",
                    }}
                >
                    ICLA Valparaíso
                </h1>

                <p
                    className="section-copy"
                    style={{
                        maxWidth: 700,
                        margin: "0 auto 36px",
                        fontSize: "clamp(1rem, 1.65vw, 1.12rem)",
                        textAlign: "center",
                        lineHeight: 1.85,
                    }}
                >
                    Una comunidad de fe, amor y servicio en el corazón de
                    Valparaíso. Te invitamos a conocernos, a crecer juntos y a
                    vivir el evangelio de Jesucristo.
                </p>

                <div
                    style={{
                        display: "flex",
                        gap: 12,
                        justifyContent: "center",
                        alignItems: "center",
                        flexWrap: "wrap",
                    }}
                >
                    <Link href="/live" className="btn-primary hero-cta">
                        ▶ Ver transmisión
                    </Link>

                    <a href="#horarios" className="btn-secondary">
                        Horarios
                    </a>

                    <a href="#ubicacion" className="btn-secondary">
                        Ubicación
                    </a>
                </div>
            </div>
        </section>
    );
}