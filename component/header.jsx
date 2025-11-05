import React, { useState } from "react";
import "./header.css";

/**
 * Header component for the rideshare app.
 *
 * Props:
 * - navItems: array of { key, label, href } for navigation links (optional)
 * - logo: React node or string shown in the logo area (optional)
 * - onSignIn: callback when Sign In is clicked (optional)
 * - onSignOut: callback when Sign Out is clicked (optional)
 * - user: optional object representing signed-in user (e.g. { name })
 */
export default function Header({
    navItems,
    logo,
    onSignIn,
    onSignOut,
    user,
}) {
    const [mobileOpen, setMobileOpen] = useState(false);

    const defaultNav = [
        { key: "ride", label: "Ride", href: "/ride" },
        { key: "drive", label: "Drive", href: "/drive" },
        { key: "orders", label: "Your Rides", href: "/orders" },
        { key: "help", label: "Help", href: "/help" },
    ];

    const items = navItems && navItems.length ? navItems : defaultNav;

    return (
        <header className="ac-header">
            <div className="ac-container">
                <div className="ac-left">
                    <div className="ac-logo" aria-label="Home">
                        {logo ? (
                            typeof logo === "string" ? (
                                <a href="/" className="ac-logo-link">{logo}</a>
                            ) : (
                                <a href="/" className="ac-logo-link">{logo}</a>
                            )
                        ) : (
                            <a href="/" className="ac-logo-link">Aces - But Better</a>
                        )}
                    </div>

                    <nav className="ac-nav">
                        <ul>
                            {items.map((it) => (
                                <li key={it.key}>
                                    <a href={it.href}>{it.label}</a>
                                </li>
                            ))}
                        </ul>
                    </nav>
                </div>

                <div className="ac-right">
                    <div className="ac-actions">
                        {user ? (
                            <>
                                <span className="ac-user">{user.name}</span>
                                <button className="ac-btn ac-btn-ghost" onClick={onSignOut}>
                                    Sign out
                                </button>
                            </>
                        ) : (
                            <>
                                <button className="ac-btn" onClick={onSignIn}>
                                    Sign in
                                </button>
                                <a className="ac-cta" href="/signup">Get started</a>
                            </>
                        )}
                    </div>

                    <button
                        className="ac-mobile-toggle"
                        aria-expanded={mobileOpen}
                        aria-label="Toggle menu"
                        onClick={() => setMobileOpen((s) => !s)}
                    >
                        <span className="ac-hamburger" />
                    </button>
                </div>
            </div>

            {/* Mobile menu */}
            <div className={`ac-mobile-menu ${mobileOpen ? "open" : ""}`}>
                <ul>
                    {items.map((it) => (
                        <li key={it.key}>
                            <a href={it.href} onClick={() => setMobileOpen(false)}>
                                {it.label}
                            </a>
                        </li>
                    ))}
                    <li className="ac-mobile-divider" />
                    {user ? (
                        <li>
                            <button className="ac-btn ac-btn-block" onClick={onSignOut}>
                                Sign out
                            </button>
                        </li>
                    ) : (
                        <>
                            <li>
                                <button className="ac-btn ac-btn-block" onClick={onSignIn}>
                                    Sign in
                                </button>
                            </li>
                            <li>
                                <a className="ac-cta ac-block" href="/signup" onClick={() => setMobileOpen(false)}>
                                    Get started
                                </a>
                            </li>
                        </>
                    )}
                </ul>
            </div>
        </header>
    );
}