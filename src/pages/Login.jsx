import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom"; // 👈 navigation hook
import { FaGoogle, FaApple, FaGithub, FaDiscord } from "react-icons/fa";

export default function Login() {
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [isError, setIsError] = useState(false);
  const nav = useNavigate(); // 👈 initialize navigate

  // Demo list (real app me API se check karna)
  const existingEmails = useMemo(
    () => ["usama@example.com", "dev@hackx.io", "hello@gmail.com"],
    []
  );

  const logos = {
    metamask: "/images/metamask.png",
    walletconnect: "/images/connect.png",
    coinbase: "/images/coinbase.png",
    hero:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=1400&auto=format&fit=crop",
  };

  // ✅ Email validation
  const validateEmail = (value) => {
    const trimmed = value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!trimmed) {
      return { text: " Email is required", error: true };
    }
    if (!emailRegex.test(trimmed)) {
      return { text: " Please enter a valid email", error: true };
    }
    const already = existingEmails.some(
      (e) => e.toLowerCase() === trimmed.toLowerCase()
    );
    if (already) {
      return { text: "Email already exists", error: true };
    }
    return { text: " Login Successful!", error: false };
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const res = validateEmail(email);
    setMsg(res.text);
    setIsError(res.error);

    if (!res.error) {
      // ✅ agar email valid hai → dashboard
      nav("/dashboard");
    }
  };

  const handleBlur = () => {
    const res = validateEmail(email);
    setMsg(res.text);
    setIsError(res.error);
  };

  const inputClass =
    "input-base " + (msg ? (isError ? "input-error" : "input-success") : "");

  return (
    <div className="page">
      <div className="grid">
        <div className="card">
          <div className="brand" />
          <img src="./images/x logo.png" alt="logo"className="brand"  />

          <h2 className="h2" style={{ color: "whitesmoke" }}>
            Welcome!
          </h2>
          <p className="sub" style={{ color: "whitesmoke" }}>
            Hack X is a place to take part in a hackathon, create and manage
            one or to judge one. Become a part of HackX community
          </p>

          {/* Enter press -> submit (button hidden) */}
          <form onSubmit={handleSubmit} noValidate>
            <div className="floating">
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={handleBlur}
                autoComplete="email"
                className={inputClass}
                aria-invalid={isError ? "true" : "false"}
                aria-describedby="email-msg"
              />
              <label htmlFor="email">Email</label>
            </div>

            {msg && (
              <p
                id="email-msg"
                className={`msg ${isError ? "msg-error" : "msg-success"}`}
                role="status"
                aria-live="polite"
              >
                {msg}
              </p>
            )}

            {/* Hidden submit so Enter works without a visible button */}
            <button
              type="submit"
              style={{ display: "none" }}
              aria-hidden="true"
              tabIndex={-1}
            />

            <div className="oauthRow">
              <button type="button" className="oauthBtn" aria-label="Sign in with Apple">
                <FaApple />
              </button>
              <button type="button" className="oauthBtn" aria-label="Sign in with Google">
                <FaGoogle />
              </button>
              <button type="button" className="oauthBtn" aria-label="Sign in with GitHub">
                <FaGithub />
              </button>
              <button type="button" className="oauthBtn" aria-label="Sign in with Discord">
                <FaDiscord />
              </button>
            </div>

            <div className="divider">
              <span></span>or continue with wallet<span></span>
            </div>

            <div className="walletStack">
              <button type="button" className="walletBtn">
                <img className="walletLogo" src={logos.metamask} alt="MetaMask" />
                MetaMask Wallet
              </button>
              <button type="button" className="walletBtn">
                <img className="walletLogo" src={logos.walletconnect} alt="WalletConnect" />
                WalletConnect
              </button>
              <button type="button" className="walletBtn">
                <img className="walletLogo" src={logos.coinbase} alt="Coinbase Wallet" />
                Coinbase Wallet
              </button>
              <button type="button" className="walletBtn">
                <img className="walletLogo" src={logos.walletconnect} alt="Wallet Connect" />
                Wallet Connect
              </button>
            </div>

            <div className="legal">
              <div>
                <a href="#">Privacy Policy</a> &nbsp;·&nbsp; <a href="#">
                  Terms of use
                </a>
              </div>
              <div>© 2025</div>
            </div>
          </form>
        </div>

        <div className="hero">
          <img src="/images/developer.png" alt="Developers working" />
        </div>
      </div>
    </div>
  );
}
