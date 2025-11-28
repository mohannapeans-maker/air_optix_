import React, { useState, useEffect } from 'react';
import { ShoppingCart, User, Menu, X, Target, Shield, BarChart3 } from 'lucide-react';
import RotatingDrone from './RotatingDrone';
import logo from '../logo.png';

const logo1 = logo;


export default function AiroptixLanding() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    // We track window width in state to ensure responsive ternary operators work dynamically
    const [width, setWidth] = useState(typeof window !== 'undefined' ? window.innerWidth : 1200);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };

        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener('scroll', handleScroll);
        window.addEventListener('resize', handleResize);
        return () => {
            window.removeEventListener('scroll', handleScroll);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div style={{ minHeight: '100vh', backgroundColor: '#020617', color: 'white', position: 'relative', overflowX: 'hidden', fontFamily: 'Inter, sans-serif' }}>

            <style>
                {`
                    @keyframes spinRing {
                        0% { transform: translate(-50%, -50%) rotate(0deg); }
                        100% { transform: translate(-50%, -50%) rotate(360deg); }
                    }
                    @keyframes pulseRing {
                        0% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
                        50% { transform: translate(-50%, -50%) scale(1.05); opacity: 0.8; }
                        100% { transform: translate(-50%, -50%) scale(0.95); opacity: 0.5; }
                    }
                    @keyframes float {
                        0% { transform: translateY(0px); }
                        50% { transform: translateY(-10px); }
                        100% { transform: translateY(0px); }
                    }
                    html { scroll-behavior: smooth; }
                `}
            </style>

            {/* Ambient Background */}
            <div style={{ position: 'fixed', top: 0, left: '25%', width: '384px', height: '384px', backgroundColor: '#06b6d4', opacity: 0.05, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }}></div>
            <div style={{ position: 'fixed', bottom: 0, right: '25%', width: '384px', height: '384px', backgroundColor: '#3b82f6', opacity: 0.05, borderRadius: '50%', filter: 'blur(80px)', pointerEvents: 'none' }}></div>

            {/* Navigation */}
            <nav
                style={{
                    position: "fixed",
                    top: 0,
                    width: "100%",
                    zIndex: 50,
                    padding: "0",
                    background: scrolled
                        ? "rgba(2, 6, 23, 0.85)"
                        : "linear-gradient(to bottom, rgba(0,0,0,0.4), transparent)",
                    backdropFilter: "blur(16px)",
                    borderBottom: scrolled
                        ? "1px solid rgba(148,163,184,0.15)"
                        : "1px solid transparent",
                    boxShadow: scrolled
                        ? "0 4px 30px rgba(0,0,0,0.5)"
                        : "0 0 0 rgba(0,0,0,0)",
                    transition: "all 0.35s ease",
                }}
            >
                <div style={{ maxWidth: "1280px", margin: "0 auto", padding: "0 28px" }}>
                    <div
                        style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            height: "84px",
                        }}
                    >
                        {/* LOGO */}
                        <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                            <img
                                src={logo}
                                alt="Airoptix Logo"
                                style={{
                                    width: "42px",
                                    height: "42px",
                                    filter:
                                        "drop-shadow(0 0 12px rgba(6,182,212,0.4)) drop-shadow(0 0 6px rgba(14,165,233,0.4))",
                                }}
                            />

                            <span
                                style={{
                                    fontSize: "30px",
                                    fontWeight: 900,
                                    letterSpacing: "-0.02em",
                                    textTransform: "uppercase",
                                    background:
                                        "linear-gradient(to right, #06b6d4, #67e8f9, #3b82f6)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    filter: "drop-shadow(0 0 10px rgba(6,182,212,0.4))",
                                }}
                            >
                                Airoptix
                            </span>
                        </div>

                        {/* DESKTOP MENU */}
                        <div
                            style={{
                                display: width >= 768 ? "flex" : "none",
                                alignItems: "center",
                                gap: "48px",
                            }}
                        >
                            {[
                                { label: "HOME", active: true },
                                { label: "PRODUCTS" },
                                { label: "TECHNOLOGY" },
                                { label: "ABOUT US" },
                            ].map((item, index) => (
                                <a
                                    key={index}
                                    href={`#${item.label.toLowerCase()}`}
                                    style={{
                                        color: item.active ? "#06b6d4" : "#cbd5e1",
                                        fontWeight: item.active ? 700 : 500,
                                        textDecoration: "none",
                                        position: "relative",
                                        paddingBottom: "6px",
                                        textTransform: "uppercase",
                                        letterSpacing: "0.05em",
                                        transition: "0.3s",
                                    }}
                                    onMouseOver={(e) => {
                                        e.target.style.color = "#06b6d4";
                                    }}
                                    onMouseOut={(e) => {
                                        e.target.style.color = item.active ? "#06b6d4" : "#cbd5e1";
                                    }}
                                >
                                    {item.label}

                                    {/* Animated Underline */}
                                    <span
                                        style={{
                                            content: '""',
                                            position: "absolute",
                                            bottom: 0,
                                            left: 0,
                                            height: "2px",
                                            width: item.active ? "100%" : "0%",
                                            background: "linear-gradient(to right, #06b6d4, #22d3ee)",
                                            transition: "width 0.3s",
                                        }}
                                        className="nav-underline"
                                    ></span>
                                </a>
                            ))}
                        </div>

                        {/* RIGHT ICONS */}
                        <div
                            style={{
                                display: width >= 768 ? "flex" : "none",
                                alignItems: "center",
                                gap: "26px",
                            }}
                        >
                            <button
                                style={{
                                    background: "none",
                                    border: "none",
                                    color: "white",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                }}
                                onMouseOver={(e) => (e.currentTarget.style.color = "#06b6d4")}
                                onMouseOut={(e) => (e.currentTarget.style.color = "white")}
                            >
                                <ShoppingCart size={22} />
                            </button>

                            <button
                                style={{
                                    background: "none",
                                    border: "none",
                                    color: "white",
                                    cursor: "pointer",
                                    transition: "0.3s",
                                }}
                                onMouseOver={(e) => (e.currentTarget.style.color = "#06b6d4")}
                                onMouseOut={(e) => (e.currentTarget.style.color = "white")}
                            >
                                <User size={22} />
                            </button>

                            <button
                                style={{
                                    width: "44px",
                                    height: "44px",
                                    backgroundColor: "rgba(30,41,59,0.8)",
                                    borderRadius: "10px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    border: "1px solid rgba(148,163,184,0.2)",
                                    cursor: "pointer",
                                    boxShadow: "0 0 14px rgba(6,182,212,0.3)",
                                }}
                            >
                                <div
                                    style={{
                                        width: "14px",
                                        height: "14px",
                                        backgroundColor: "#22d3ee",
                                        borderRadius: "50%",
                                        boxShadow: "0 0 8px #22d3ee",
                                    }}
                                ></div>
                            </button>
                        </div>

                        {/* MOBILE MENU BUTTON */}
                        <button
                            style={{
                                display: width < 768 ? "block" : "none",
                                background: "none",
                                border: "none",
                                color: "white",
                                cursor: "pointer",
                            }}
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                        </button>
                    </div>
                </div>

                {/* MOBILE MENU */}
                {mobileMenuOpen && (
                    <div
                        style={{
                            backgroundColor: "rgba(2, 6, 23, 0.98)",
                            backdropFilter: "blur(16px)",
                            borderTop: "1px solid rgba(148,163,184,0.2)",
                            padding: "20px 24px",
                        }}
                    >
                        {["HOME", "PRODUCTS", "TECHNOLOGY", "ABOUT US"].map((item) => (
                            <a
                                key={item}
                                href={`#${item.toLowerCase()}`}
                                style={{
                                    display: "block",
                                    padding: "10px 0",
                                    color: "#cbd5e1",
                                    textDecoration: "none",
                                    textTransform: "uppercase",
                                    fontWeight: 600,
                                    letterSpacing: "0.08em",
                                }}
                            >
                                {item}
                            </a>
                        ))}
                    </div>
                )}
            </nav>

            {/* Main Section */}
            <section
                style={{
                    padding: "0px 24px 50px",
                    position: "relative",
                    background:
                        "radial-gradient(circle at 20% 30%, rgba(6,182,212,0.15), transparent 40%), radial-gradient(circle at 80% 70%, rgba(249,115,22,0.18), transparent 45%)",
                    overflow: "hidden"
                }}
            >
                {/* Glowing backdrop blur lines */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: "10%",
                        width: "60%",
                        height: "100%",
                        background:
                            "linear-gradient(to bottom, rgba(6,182,212,0.1), rgba(6,182,212,0))",
                        filter: "blur(120px)",
                        opacity: 0.55,
                        pointerEvents: "none"
                    }}
                />

                <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: width >= 1024 ? "1fr 1fr" : "1fr",
                            alignItems: "center",
                            paddingTop: width >= 1024 ? "140px" : "120px",
                        }}
                    >
                        {/* LEFT CONTENT */}
                        <div style={{ position: "relative", zIndex: 10 }}>

                            {/* Glowing Heading */}
                            <h1
                                style={{
                                    fontSize: width >= 1024 ? "110px" : "74px",
                                    fontWeight: 900,
                                    lineHeight: 0.9,
                                    letterSpacing: "-0.03em",
                                    color: "#ffffff",
                                    textTransform: "uppercase",
                                    background: "linear-gradient(to bottom, #ffffff, #dbeafe 60%, #93c5fd)",
                                    WebkitBackgroundClip: "text",
                                    WebkitTextFillColor: "transparent",
                                    textShadow: "0 0 60px rgba(14,165,233,0.35)",
                                    margin: 0
                                }}
                            >
                                SEE THE <br />

                                <span
                                    style={{
                                        display: "inline-block",
                                        color: "#06b6d4",
                                        background: "linear-gradient(to right, #06b6d4, #22d3ee, #67e8f9)",
                                        WebkitBackgroundClip: "text",
                                        WebkitTextFillColor: "transparent",
                                        filter: "drop-shadow(0 0 25px rgba(6,182,212,0.65))",
                                        letterSpacing: "-0.015em"
                                    }}
                                >
                                    UNSEEN
                                </span>
                            </h1>

                            {/* Futuristic sub-heading */}
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: "18px",
                                    marginTop: "32px",
                                    opacity: 0.92,
                                }}
                            >
                                <div
                                    style={{
                                        height: "2px",
                                        width: "70px",
                                        background: "linear-gradient(to right, #06b6d4, transparent)",
                                        boxShadow: "0 0 12px rgba(6,182,212,0.6)"
                                    }}
                                />

                                <p
                                    style={{
                                        color: "#22d3ee",
                                        fontSize: "20px",
                                        fontWeight: 700,
                                        letterSpacing: "0.18em",
                                        textTransform: "uppercase",
                                        filter: "drop-shadow(0 0 12px rgba(6,182,212,0.5))",
                                        margin: 0
                                    }}
                                >
                                    NEXT-GEN RECONNAISSANCE OPTICS
                                </p>
                            </div>

                            {/* Neon CTA Button */}
                            <button
                                style={{
                                    marginTop: "48px",
                                    padding: "20px 46px",
                                    borderRadius: "12px",
                                    fontWeight: 800,
                                    fontSize: "16px",
                                    letterSpacing: "0.08em",
                                    textTransform: "uppercase",
                                    cursor: "pointer",
                                    border: "0",
                                    background:
                                        "linear-gradient(135deg, #f97316 0%, #ea580c 40%, #fb923c 100%)",
                                    color: "#fff",
                                    boxShadow:
                                        "0 18px 45px rgba(249,115,22,0.45), 0 0 40px rgba(249,115,22,0.7)",
                                    transition: "0.3s",
                                }}
                                onMouseOver={(e) => (e.currentTarget.style.boxShadow = "0 25px 60px rgba(249,115,22,0.7)")}
                                onMouseOut={(e) => (e.currentTarget.style.boxShadow = "0 18px 45px rgba(249,115,22,0.45)")}
                            >
                                Explore Products
                            </button>
                        </div>

                        {/* RIGHT CONTENT */}
                        <div style={{ position: "relative", height: "650px", marginTop: width >= 1024 ? "0" : "60px" }}>
                            {/* Outer neon glow ring */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    width: "520px",
                                    height: "520px",
                                    transform: "translate(-50%, -50%)",
                                    borderRadius: "50%",
                                    border: "1px solid rgba(6,182,212,0.25)",
                                    boxShadow: "0 0 80px rgba(6,182,212,0.25)",
                                    filter: "blur(0.6px)"
                                }}
                            />

                            {/* Inner scan rings */}
                            <div
                                style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    width: "420px",
                                    height: "420px",
                                    transform: "translate(-50%, -50%)",
                                    borderRadius: "50%",
                                    border: "2px dashed rgba(6,182,212,0.35)",
                                    animation: "spinRing 12s linear infinite"
                                }}
                            />

                            <div
                                style={{
                                    position: "absolute",
                                    top: "50%",
                                    left: "50%",
                                    width: "350px",
                                    height: "350px",
                                    transform: "translate(-50%, -50%)",
                                    borderRadius: "50%",
                                    border: "1px solid rgba(6,182,212,0.45)",
                                    animation: "pulseRing 4s ease-in-out infinite"
                                }}
                            />

                            <RotatingDrone />
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section
                style={{
                    padding: "30px 24px",
                    position: "relative",
                }}
            >
                <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
                    <div
                        style={{
                            display: "grid",
                            gridTemplateColumns: width >= 768 ? "repeat(3, 1fr)" : "1fr",
                            gap: "40px",
                        }}
                    >
                        {/* ==== GENERIC FEATURE CARD REUSABLE FUNCTION ==== */}
                        {[
                            {
                                title: "AI TARGETING",
                                desc: "Advanced precision targeting with artificial intelligence algorithms",
                                icon: <Target style={{ color: "#22d3ee" }} size={30} />,
                            },
                            {
                                title: "ENHANCED PRECISION",
                                desc: "Military-grade accuracy and reliability for critical operations",
                                icon: <Shield style={{ color: "#22d3ee" }} size={30} />,
                            },
                            {
                                title: "REAL-TIME ANALYTICS",
                                desc: "Instant data processing and comprehensive mission insights",
                                icon: <BarChart3 style={{ color: "#22d3ee" }} size={30} />,
                            },
                        ].map((item, index) => (
                            <div key={index} style={{ position: "relative" }}>

                                {/* Outer Glow Layer */}
                                <div
                                    style={{
                                        position: "absolute",
                                        inset: 0,
                                        borderRadius: "20px",
                                        background:
                                            "linear-gradient(135deg, rgba(6,182,212,0.15), transparent 60%)",
                                        filter: "blur(26px)",
                                        opacity: 0.8,
                                    }}
                                ></div>

                                {/* MAIN CARD */}
                                <div
                                    style={{
                                        position: "relative",
                                        padding: "36px",
                                        borderRadius: "20px",
                                        backgroundColor: "rgba(15,23,42,0.55)",
                                        backdropFilter: "blur(12px)",
                                        border: "1px solid rgba(148,163,184,0.15)",
                                        boxShadow:
                                            "0 10px 40px rgba(0,0,0,0.35), inset 0 0 20px rgba(6,182,212,0.05)",
                                        transition: "0.35s",
                                        transform: "translateY(0px)",
                                    }}
                                    onMouseOver={(e) => {
                                        e.currentTarget.style.transform = "translateY(-8px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 20px 50px rgba(0,0,0,0.55), 0 0 25px rgba(6,182,212,0.45)";
                                    }}
                                    onMouseOut={(e) => {
                                        e.currentTarget.style.transform = "translateY(0px)";
                                        e.currentTarget.style.boxShadow =
                                            "0 10px 40px rgba(0,0,0,0.35), inset 0 0 20px rgba(6,182,212,0.05)";
                                    }}
                                >
                                    {/* ICON CONTAINER */}
                                    <div
                                        style={{
                                            width: "90px",
                                            height: "90px",
                                            margin: "0 auto 28px",
                                            borderRadius: "16px",
                                            background:
                                                "linear-gradient(135deg, rgba(6,182,212,0.15), rgba(2,6,23,0.6))",
                                            border: "1px solid rgba(148,163,184,0.2)",
                                            display: "flex",
                                            alignItems: "center",
                                            justifyContent: "center",
                                            boxShadow: "0 0 28px rgba(6,182,212,0.3)",
                                            transition: "0.3s",
                                        }}
                                    >
                                        {item.icon}
                                    </div>

                                    {/* TITLE */}
                                    <h3
                                        style={{
                                            fontSize: "22px",
                                            fontWeight: 800,
                                            textAlign: "center",
                                            marginBottom: "12px",
                                            letterSpacing: "0.08em",
                                            color: "white",
                                            textTransform: "uppercase",
                                            margin: "0 0 12px 0"
                                        }}
                                    >
                                        {item.title}
                                    </h3>

                                    {/* DESCRIPTION */}
                                    <p
                                        style={{
                                            color: "#94a3b8",
                                            textAlign: "center",
                                            fontSize: "15px",
                                            lineHeight: 1.6,
                                            margin: 0
                                        }}
                                    >
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer Tagline */}
            <section
                style={{
                    padding: "30px 0px",
                    position: "relative",
                    textAlign: "center",
                    overflow: "hidden",
                    marginTop: "0px"
                }}
            >
                <div
                    style={{
                        position: "absolute",
                        top: "-80px",
                        left: "50%",
                        transform: "translateX(-50%)",
                        width: "600px",
                        height: "300px",
                        background:
                            "radial-gradient(circle, rgba(6,182,212,0.12) 0%, transparent 70%)",
                        filter: "blur(80px)",
                        opacity: 0.6,
                        pointerEvents: "none",
                    }}
                />

                <div style={{ maxWidth: "1280px", margin: "0 auto", position: "relative" }}>
                    <h2
                        style={{
                            fontSize: width >= 1024 ? "42px" : "30px",
                            fontWeight: 900,
                            textTransform: "uppercase",
                            letterSpacing: "0.12em",
                            background:
                                "linear-gradient(to bottom, #ffffff, #dbeafe 40%, #93c5fd 100%)",
                            WebkitBackgroundClip: "text",
                            WebkitTextFillColor: "transparent",
                            marginBottom: "28px",
                            textShadow: "0 0 35px rgba(14,165,233,0.35)",
                            lineHeight: 1.2
                        }}
                    >
                        POWERING THE FUTURE OF AERIAL INTELLIGENCE
                    </h2>

                    {/* Hologram separator */}
                    <div
                        style={{
                            height: "2px",
                            width: "300px",
                            margin: "0 auto",
                            background:
                                "linear-gradient(to right, transparent, #06b6d4, transparent)",
                            boxShadow: "0 0 18px rgba(6,182,212,0.6)",
                        }}
                    />
                </div>
            </section>

            {/* Footer */}
            <footer
                style={{
                    padding: "40px 24px",
                    position: "relative",
                    borderTop: "1px solid rgba(51,65,85,0.35)",
                    background:
                        "linear-gradient(to bottom, rgba(15,23,42,0.7), rgba(2,6,23,0.9))",
                    backdropFilter: "blur(10px)",
                }}
            >
                {/* Soft glow strip */}
                <div
                    style={{
                        position: "absolute",
                        top: 0,
                        left: 0,
                        right: 0,
                        height: "2px",
                        background:
                            "linear-gradient(to right, transparent, #06b6d4, transparent)",
                        opacity: 0.6,
                    }}
                />

                <div style={{ maxWidth: "1280px", margin: "0 auto" }}>
                    <div
                        style={{
                            display: "flex",
                            flexDirection: width >= 768 ? "row" : "column",
                            justifyContent: "space-between",
                            alignItems: "center",
                            gap: width < 768 ? "20px" : 0,
                        }}
                    >
                        <p
                            style={{
                                color: "#8ea3b8",
                                fontSize: "12px",
                                letterSpacing: "0.12em",
                                textTransform: "uppercase",
                                textAlign: "center",
                                opacity: 0.9,
                                margin: 0
                            }}
                        >
                            ADVANCED RECONNAISSANCE • SUPERIOR INTELLIGENCE • TACTICAL SYSTEMS
                        </p>

                        <p
                            style={{
                                color: "#64748b",
                                fontSize: "12px",
                                textAlign: "center",
                                margin: 0
                            }}
                        >
                            © 2024 AIROPTIX SYSTEMS. ALL RIGHTS RESERVED.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    );
}