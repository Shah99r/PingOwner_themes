"use client";

import { useState } from "react";
import { PingLogo } from "../ui/Icons";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="nav-inner">
        {/* Hamburger Button */}
        <button 
          className={`hamburger-btn ${mobileMenuOpen ? 'open' : ''}`}
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* Brand */}
        <a href="/profile" className="brand">
          <PingLogo />
          <span>PingOwner</span>
        </a>

        {/* Desktop Nav */}
        <nav className="desktop-nav">
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#stickers">Buy Stickers</a>
          <ThemeSwitcher />
          <a href="#login" className="login-button">
            Login
          </a>
        </nav>

        {/* Mobile Login */}
        <a href="#login" className="mobile-login">
          Login
        </a>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <>
          <div className="mobile-overlay" onClick={() => setMobileMenuOpen(false)} />
          <div className="mobile-menu">
            <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
            <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
            <a href="#how-it-works" onClick={() => setMobileMenuOpen(false)}>How it Works</a>
            <a href="#stickers" onClick={() => setMobileMenuOpen(false)}>Buy Stickers</a>
            <div className="mobile-theme">
              <ThemeSwitcher />
            </div>
          </div>
        </>
      )}
    </header>
  );
}
