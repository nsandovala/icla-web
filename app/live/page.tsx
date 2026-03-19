import Link from "next/link";

export default function LivePage() {
    const isLive = false;

    return (
        <main
            style={{
                minHeight: "100vh",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
                padding: "80px 16px 48px",
                position: "relative",
                overflow: "hidden",
            }}
        >
            {/* Ambient glow */}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    top: "-15%",
                    left: "50%",
                    transform: "translateX(-50%)",
                    width: 600,
                    height: 400,
                    background:
                        "radial-gradient(ellipse, rgba(201,162,39,0.06) 0%, transparent 70%)",
                    filter: "blur(40px)",
                    pointerEvents: "none",
                }}
            />

            <div
                className="container-main animate-fade-up"
                style={{ maxWidth: 920, position: "relative", zIndex: 1 }}
            >
                {/* Header */}
                <div style={{ marginBottom: 28 }}>
                    <span className="section-kicker">Transmisión</span>
                    <h1 className="section-title" style={{ marginBottom: 8 }}>
                        ICLA Valparaíso en vivo
                    </h1>
                    <p className="section-copy" style={{ marginBottom: 0 }}>
                        Sigue nuestras reuniones y actividades en tiempo real.
                    </p>
                </div>

                {/* Video container */}
                <div
                    className="glass"
                    style={{
                        width: "100%",
                        aspectRatio: "16 / 9",
                        overflow: "hidden",
                        display: "grid",
                        placeItems: "center",
                        position: "relative",
                        padding: 0,
                    }}
                >
                    {isLive ? (
                        <iframe
                            width="100%"
                            height="100%"
                            src="https://www.youtube.com/embed/TU_VIDEO_O_LIVE_ID"
                            title="Transmisión ICLA Valparaíso"
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                            allowFullScreen
                            style={{
                                border: 0,
                                position: "absolute",
                                inset: 0,
                                width: "100%",
                                height: "100%",
                            }}
                        />
                    ) : (
                        <div style={{ textAlign: "center", padding: 40 }}>
                            {/* Status indicator */}
                            <div
                                style={{
                                    display: "inline-flex",
                                    alignItems: "center",
                                    gap: 8,
                                    padding: "8px 18px",
                                    borderRadius: 999,
                                    background: "rgba(255,255,255,0.04)",
                                    border: "1px solid rgba(255,255,255,0.06)",
                                    marginBottom: 28,
                                    fontSize: "0.75rem",
                                    fontWeight: 600,
                                    color: "var(--muted)",
                                    textTransform: "uppercase",
                                    letterSpacing: "0.1em",
                                }}
                            >
                                <span className="pulse-dot" />
                                Fuera de línea
                            </div>

                            <h2
                                style={{
                                    fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
                                    fontWeight: 700,
                                    margin: "0 0 12px",
                                    color: "var(--text)",
                                    letterSpacing: "-0.02em",
                                }}
                            >
                                Ahora no estamos en vivo
                            </h2>
                            <p
                                style={{
                                    margin: 0,
                                    color: "var(--muted)",
                                    maxWidth: 380,
                                    marginInline: "auto",
                                    lineHeight: 1.7,
                                    fontSize: "0.9rem",
                                }}
                            >
                                Vuelve durante nuestros horarios de reunión o
                                revisa nuestras redes para próximos anuncios.
                            </p>
                        </div>
                    )}
                </div>

                {/* Actions */}
                <div
                    style={{
                        marginTop: 24,
                        display: "flex",
                        gap: 12,
                        flexWrap: "wrap",
                    }}
                >
                    <Link href="/" className="btn-secondary">
                        ← Volver al inicio
                    </Link>
                    <a
                        href="https://www.facebook.com/iclavalparaiso"
                        target="_blank"
                        rel="noreferrer"
                        className="btn-primary"
                    >
                        Facebook
                    </a>
                </div>
            </div>
        </main>
    );
}