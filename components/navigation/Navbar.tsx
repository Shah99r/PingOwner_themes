import { PingLogo } from "../ui/Icons";
import { ThemeSwitcher } from "./ThemeSwitcher";

export function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-inner">
        <a href="/profile" className="brand">
          <PingLogo />
          <span>PingOwner</span>
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#pricing">Pricing</a>
          <a href="#how-it-works">How it Works</a>
          <a href="#stickers">Buy Stickers</a>
          <ThemeSwitcher />
          <a href="#login" className="login-button">
            Login
          </a>
        </nav>
      </div>
    </header>
  );
}
