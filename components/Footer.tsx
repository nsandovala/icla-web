export default function Footer() {
    return (
        <footer style={{ padding: "32px 0 52px" }}>
            <div className="container-main">
                <hr className="divider" style={{ marginBottom: 24 }} />
                <div
                    style={{
                        display: "flex",
                        justifyContent: "space-between",
                        gap: 14,
                        flexWrap: "wrap",
                        color: "var(--muted)",
                        fontSize: "0.82rem",
                        letterSpacing: "0.01em",
                    }}
                >
                    <span style={{ opacity: 0.7 }}>
                        © {new Date().getFullYear()} ICLA Valparaíso
                    </span>
                    <span style={{ opacity: 0.7 }}>
                        Iglesia de Cristo Latinoamericana
                    </span>
                </div>
            </div>
        </footer>
    );
}