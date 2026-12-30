// Member sign-in and sign-up on THIS site: one form with Sign in / Sign up tabs, the reCAPTCHA
// widget shown whenever PUBLIC_RECAPTCHA_SITE_KEY is set, and the email-verification and
// owner-approval states from the shared member store.
import { type FormEvent, useEffect, useId, useRef, useState } from "react";
import { useMember } from "../../hooks/members/useMember";
import { PROFILE_ON_SIGNUP } from "../../wix/members/auth";
import { RECAPTCHA_SITE_KEY, loadRecaptcha, postWithCaptcha } from "../../wix/members/captcha";
import styles from "./LoginForm.module.css";

export interface LoginFormProps {
  onSuccess?: () => void;
}

type Mode = "login" | "register";

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const { login, register, verifyEmail, error: storeError } = useMember();
  const uid = useId();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [code, setCode] = useState("");
  const [verification, setVerification] = useState(false);
  const [pending, setPending] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [info, setInfo] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const captchaRef = useRef<HTMLDivElement>(null);
  const widgetId = useRef<number | null>(null);
  const tabRefs = useRef<Record<Mode, HTMLButtonElement | null>>({ login: null, register: null });

  // Show the reCAPTCHA widget by default (once the site key is configured).
  useEffect(() => {
    if (!RECAPTCHA_SITE_KEY || verification || pending || !captchaRef.current) return;
    let cancelled = false;
    loadRecaptcha()
      .then((api) => {
        if (cancelled || !captchaRef.current || widgetId.current !== null) return;
        widgetId.current = api.render(captchaRef.current, {
          sitekey: RECAPTCHA_SITE_KEY,
          callback: (t) => setToken(t),
          "expired-callback": () => setToken(null),
          "error-callback": () => setToken(null),
        });
      })
      .catch(() => setError("The security check could not load. Check your connection and try again."));
    return () => {
      cancelled = true;
    };
  }, [verification, pending]);

  function switchMode(next: Mode) {
    setMode(next);
    setError(null);
    setToken(null);
    if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
    tabRefs.current[next]?.focus();
  }

  // Arrow keys move between the two tabs, as the tab pattern expects.
  function onTabKey(event: React.KeyboardEvent<HTMLButtonElement>) {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      switchMode(mode === "login" ? "register" : "login");
    }
  }

  function returnTo(): string {
    const wanted = new URLSearchParams(window.location.search).get("returnTo");
    if (wanted?.startsWith("/") && !wanted.startsWith("//")) return wanted;
    return onSuccess ? window.location.pathname + window.location.search : "/account";
  }

  function done() {
    if (onSuccess) return onSuccess();
    window.location.assign(returnTo());
  }

  function resetCaptcha() {
    setToken(null);
    if (widgetId.current !== null) window.grecaptcha?.reset(widgetId.current);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setError(null);
    if (RECAPTCHA_SITE_KEY && !token) {
      setError("Please complete the security check first.");
      return;
    }
    setBusy(true);
    try {
      let result;
      if (RECAPTCHA_SITE_KEY) {
        // Sign-in and sign-up both go through the routes that take the reCAPTCHA token.
        result = await postWithCaptcha(mode, email, password, token ?? "", returnTo());
      } else {
        const options = { returnTo: returnTo() };
        result =
          mode === "login"
            ? await login(email, password, options)
            : await register(email, password, PROFILE_ON_SIGNUP ? { firstName, lastName } : undefined, options);
      }
      if (result.state === "SUCCESS" && result.redirectUrl) return; // navigating to Wix and back
      if (result.state === "SUCCESS") return done();
      if (result.state === "EMAIL_VERIFICATION_REQUIRED") setVerification(true);
      if (result.state === "OWNER_APPROVAL_REQUIRED") setPending(true);
      if (result.state === "FAILURE") {
        setError(result.error ?? "Could not sign in.");
        resetCaptcha();
      }
    } finally {
      setBusy(false);
    }
  }

  async function submitCode(event: FormEvent) {
    event.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const result = await verifyEmail(code);
      if (result.state === "SUCCESS" && result.redirectUrl) return;
      if (result.state === "SUCCESS") return done();
      if (result.state === "OWNER_APPROVAL_REQUIRED") setPending(true);
      if (result.state === "FAILURE") setError(result.error ?? "That code did not work.");
    } finally {
      setBusy(false);
    }
  }

  if (pending) {
    return (
      <div className={styles.notice} role="status">
        <p className={styles.noticeTitle}>Your account is awaiting approval.</p>
        <p>We’ll let you know once it’s approved. You can then sign in with the same email and password.</p>
      </div>
    );
  }

  if (verification) {
    // Wix keeps the pending verification on the server. A fresh code comes from signing in again
    // with the same email and password, which is what "Send a new code" does.
    async function sendNewCode() {
      setBusy(true);
      setError(null);
      try {
        const result = RECAPTCHA_SITE_KEY
          ? await postWithCaptcha("login", email, password, token ?? "", returnTo())
          : await login(email, password, { returnTo: returnTo() });
        if (result.state === "SUCCESS" && result.redirectUrl) return;
        if (result.state === "SUCCESS") return done();
        if (result.state === "EMAIL_VERIFICATION_REQUIRED") {
          setCode("");
          setError(null);
          setInfo("We sent a new code. Use the newest email, as older codes stop working.");
        }
        if (result.state === "OWNER_APPROVAL_REQUIRED") setPending(true);
        if (result.state === "FAILURE") setError(result.error ?? "Could not send a new code. Try again.");
      } finally {
        setBusy(false);
      }
    }

    return (
      <form onSubmit={submitCode} className={styles.form} noValidate>
        <p className={styles.intro}>
          We sent a verification code to <strong>{email}</strong>. Enter the code from that email. It expires after a short time.
        </p>
        <label className={styles.field} htmlFor={`${uid}-code`}>
          <span className={styles.label}>Verification code</span>
          <input
            id={`${uid}-code`}
            required
            autoFocus
            inputMode="numeric"
            autoComplete="one-time-code"
            value={code}
            onChange={(e) => setCode(e.target.value.replace(/\s+/g, ""))}
            className={styles.input}
          />
        </label>
        {info && !error && <p className={styles.info} role="status">{info}</p>}
        {(error || storeError) && <p className={styles.error} role="alert">{error ?? storeError}</p>}
        <button type="submit" disabled={busy} className={styles.submit}>
          {busy ? "Verifying…" : "Verify"}
        </button>
        <div className={styles.actions}>
          <button type="button" className={styles.link} disabled={busy} onClick={sendNewCode}>
            Send a new code
          </button>
          <button
            type="button"
            className={styles.link}
            disabled={busy}
            onClick={() => {
              setVerification(false);
              setInfo(null);
              setError(null);
            }}
          >
            Use a different email
          </button>
        </div>
        <p className={styles.help}>
          Didn’t get the email? Check spam. Sign-up creates your account straight away, so don’t create a second one with the same email.
        </p>
      </form>
    );
  }

  const isLogin = mode === "login";

  return (
    <div className={styles.wrap}>
      <div role="tablist" aria-label="Sign in or sign up" className={styles.tabs}>
        {(["login", "register"] as const).map((m) => (
          <button
            key={m}
            ref={(el) => {
              tabRefs.current[m] = el;
            }}
            id={`${uid}-tab-${m}`}
            type="button"
            role="tab"
            aria-selected={mode === m}
            aria-controls={`${uid}-panel`}
            tabIndex={mode === m ? 0 : -1}
            onClick={() => switchMode(m)}
            onKeyDown={onTabKey}
            className={mode === m ? styles.tabActive : styles.tab}
          >
            {m === "login" ? "Sign in" : "Sign up"}
          </button>
        ))}
      </div>

      <form id={`${uid}-panel`} role="tabpanel" aria-labelledby={`${uid}-tab-${mode}`} onSubmit={submit} className={styles.form} noValidate>
        {!isLogin && PROFILE_ON_SIGNUP && (
          <div className={styles.row}>
            <label className={styles.field} htmlFor={`${uid}-first`}>
              <span className={styles.label}>First name</span>
              <input id={`${uid}-first`} value={firstName} onChange={(e) => setFirstName(e.target.value)} className={styles.input} autoComplete="given-name" />
            </label>
            <label className={styles.field} htmlFor={`${uid}-last`}>
              <span className={styles.label}>Last name</span>
              <input id={`${uid}-last`} value={lastName} onChange={(e) => setLastName(e.target.value)} className={styles.input} autoComplete="family-name" />
            </label>
          </div>
        )}
        <label className={styles.field} htmlFor={`${uid}-email`}>
          <span className={styles.label}>Email</span>
          <input id={`${uid}-email`} required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} className={styles.input} />
        </label>
        <label className={styles.field} htmlFor={`${uid}-password`}>
          <span className={styles.label}>Password</span>
          <input
            id={`${uid}-password`}
            required
            type="password"
            autoComplete={isLogin ? "current-password" : "new-password"}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className={styles.input}
          />
        </label>

        {RECAPTCHA_SITE_KEY && (
          <div className={styles.captcha}>
            <div ref={captchaRef} />
          </div>
        )}

        {error && <p className={styles.error} role="alert">{error}</p>}
        {!error && storeError && <p className={styles.error} role="alert">{storeError}</p>}

        <button type="submit" disabled={busy} className={styles.submit}>
          {busy ? "Working…" : isLogin ? "Sign in" : "Create account"}
        </button>
        <p className={styles.switch}>
          {isLogin ? (
            <>New here? <button type="button" className={styles.link} onClick={() => switchMode("register")}>Create an account</button></>
          ) : (
            <>Already a member? <button type="button" className={styles.link} onClick={() => switchMode("login")}>Sign in</button></>
          )}
        </p>
      </form>
    </div>
  );
}
