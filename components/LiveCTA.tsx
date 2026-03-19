import Link from "next/link";

export default function LiveCTA() {
    return (
        <section
            className="section"
            style={{
                textAlign: "center",
                position: "relative",
                overflow: "hidden",
            }}
        >
            <div className="section-glow" />

            {/* Atmospheric background layers */}
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    inset: 0,
                    background:
                        "radial-gradient(ellipse 70% 50% at center, rgba(201,162,39,0.05) 0%, transparent 70%)",
                    pointerEvents: "none",
                }}
            />
            <div
                aria-hidden
                style={{
                    position: "absolute",
                    top: "50%",
                    left: "50%",
                    transform: "translate(-50%, -50%)",
                    width: 500,
                    height: 500,
                    background: "radial-gradient(circle, rgba(201,162,39,0.04) 0%, transparent 60%)",
                    filter: "blur(40px)",
                    pointerEvents: "none",
                }}
            />

            <div
                className="container-main animate-fade-up"
                style={{ position: "relative", zIndex: 1 }}
            >
                <span className="section-kicker">En vivo</span>

                <h2 className="section-title" style={{ margin: "10px auto 18px" }}>
                    Conéctate desde donde estés
                </h2>

                <p
                    className="section-copy"
                    style={{
                        maxWidth: 480,
                        margin: "0 auto 40px",
                        textAlign: "center",
                    }}
                >
                    Si no puedes acompañarnos presencialmente, únete a nuestras
                    transmisiones en línea y sé parte de la reunión.
                </p>

                <Link href="/live" className="btn-primary">
                    ▶ Ir a transmisión en vivo
                </Link>
            </div>
        </section>
    );
}