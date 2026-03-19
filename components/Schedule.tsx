import { schedule } from "@/data/schedule";
import SectionTitle from "./SectionTitle";
import Reveal from "./Reveal";

function ModeBadge({ mode }: { mode: string }) {
    const cls =
        mode === "Presencial"
            ? "badge badge-presencial"
            : mode === "Zoom"
                ? "badge badge-zoom"
                : "badge badge-online";

    return <span className={cls}>{mode}</span>;
}

export default function Schedule() {
    return (
        <section
            className="section"
            id="horarios"
            style={{ position: "relative" }}
        >
            <div className="section-glow" />

            <div className="container-main">
                <SectionTitle
                    kicker="Agenda semanal"
                    title="Horarios de reunión"
                    copy="Cada semana nos reunimos para adorar, orar y crecer juntos. Encuentra el espacio que más te acomode."
                />

                <div className="grid-cards grid-cards-3 card-group">
                    {schedule.map((day, index) => (
                        <Reveal key={day.day} delay={index * 0.07}>
                            <div
                                className="glass schedule-card"
                                style={{
                                    padding: "28px 24px",
                                    minHeight: 210,
                                    display: "flex",
                                    flexDirection: "column",
                                }}
                            >
                                <h3
                                    style={{
                                        fontSize: "0.96rem",
                                        fontWeight: 700,
                                        margin: "0 0 20px",
                                        letterSpacing: "0.02em",
                                        background:
                                            "linear-gradient(135deg, #f0d98d 0%, #c9a227 70%, #a67f1e 100%)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        backgroundClip: "text",
                                    }}
                                >
                                    {day.day}
                                </h3>

                                <ul
                                    style={{
                                        listStyle: "none",
                                        margin: 0,
                                        padding: 0,
                                        display: "flex",
                                        flexDirection: "column",
                                        gap: 16,
                                    }}
                                >
                                    {day.events.map((ev, i) => (
                                        <li key={`${day.day}-${ev.title}-${i}`}>
                                            <p
                                                style={{
                                                    margin: "0 0 6px",
                                                    fontWeight: 600,
                                                    fontSize: "0.9rem",
                                                    color: "var(--text)",
                                                    lineHeight: 1.45,
                                                }}
                                            >
                                                {ev.title}
                                            </p>

                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                    gap: 8,
                                                    flexWrap: "wrap",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        fontSize: "0.8rem",
                                                        color: "var(--muted)",
                                                        fontVariantNumeric:
                                                            "tabular-nums",
                                                    }}
                                                >
                                                    {ev.time} hrs
                                                </span>

                                                <ModeBadge mode={ev.mode} />
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </Reveal>
                    ))}
                </div>
            </div>
        </section>
    );
}