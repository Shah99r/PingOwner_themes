import { PingLogo } from "../ui/Icons";

export function ProfileFooter() {
  return (
    <>
      <div className="ad-space" aria-hidden="true" />

      <footer className="footer">
        <PingLogo large />
        <div className="footer-brand">PingOwner</div>

        <div className="footer-links">
          <a href="#privacy">Privacy Policy</a>
          <a href="#terms">Terms of Service</a>
          <a href="#support">Contact Support</a>
          <a href="#faq">FAQ</a>
        </div>

        <p>© 2026 PingOwner Protection Systems. All rights reserved.</p>
      </footer>
    </>
  );
}
