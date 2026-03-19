export default function Accessibility() {
    return (
        <section
            className="section"
            id="accesibilidad"
            style={{ position: "relative" }}
        >
            <div className="section-glow" />

            <div className="container-main">
                <div
                    className="glass glass-feature animate-fade-up"
                    style={{
                        padding: "56px 44px",
                        borderColor: "rgba(201, 162, 39, 0.12)",
                        maxWidth: 780,
                        margin: "0 auto",
                        textAlign: "center",
                        position: "relative",
                        overflow: "hidden",
                    }}
                >
                    <div
                        aria-hidden
                        style={{
                            position: "absolute",
                            top: -50,
                            left: "50%",
                            transform: "translateX(-50%)",
                            width: 340,
                            height: 130,
                            background:
                                "radial-gradient(ellipse, rgba(201,162,39,0.08) 0%, transparent 70%)",
                            pointerEvents: "none",
                        }}
                    />

                    <div
                        style={{
                            fontSize: "2rem",
                            marginBottom: 18,
                            display: "flex",
                            justifyContent: "center",
                            gap: 4,
                            filter: "saturate(0.72)",
                        }}
                        role="img"
                        aria-label="Lengua de señas"
                    >
                        <span>🙌</span>
                    </div>

                    <span className="section-kicker">Inclusión</span>

                    <h2
                        className="section-title"
                        style={{
                            margin: "10px auto 18px",
                            maxWidth: 520,
                        }}
                    >
                        Accesibilidad en nuestras reuniones
                    </h2>

                    <p
                        className="section-copy"
                        style={{
                            margin: "0 auto",
                            textAlign: "center",
                            maxWidth: 520,
                        }}
                    >
                        Contamos con interpretación en{" "}
                        <strong
                            style={{
                                background:
                                    "linear-gradient(135deg, #f0d98d 0%, #c9a227 70%, #a67f1e 100%)",
                                WebkitBackgroundClip: "text",
                                WebkitTextFillColor: "transparent",
                                backgroundClip: "text",
                            }}
                        >
                            Lengua de Señas Chilena (LSCh)
                        </strong>{" "}
                        durante nuestros cultos principales, porque creemos que
                        el mensaje de Cristo es para todas las personas, sin
                        excepción.
                    </p>
                </div>
            </div>
        </section>
    );
}