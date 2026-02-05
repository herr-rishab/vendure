import { useMemo, useState } from "react";
import "./App.css";

const US_STATES = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
];

function App() {
  const [mode, setMode] = useState("login");
  const [role, setRole] = useState("customer");
  const [stateQuery, setStateQuery] = useState("");
  const [focused, setFocused] = useState(false);

  const filteredStates = useMemo(() => {
    const query = stateQuery.trim().toLowerCase();
    if (!query) return US_STATES;
    return US_STATES.filter(
      (state) =>
        state.name.toLowerCase().includes(query) ||
        state.code.toLowerCase().includes(query)
    );
  }, [stateQuery]);

  return (
    <div className="page">
      <div className="ambient-sphere one" />
      <div className="ambient-sphere two" />
      <div className="grid-lines" />

      <main className="auth-shell">
        <section className="hero">
          <div className="brand">
            <span className="brand-badge">Vendure</span>
            <span className="brand-dot" />
            <span className="brand-subtitle">Luxury Marketplace</span>
          </div>
          <h1>
            Elevated services,{" "}
            <span className="accent">beautifully delivered.</span>
          </h1>
          <p>
            A refined marketplace for customers who expect more and
            professionals who deliver it. Designed to feel bespoke from the
            first tap to the final touch.
          </p>
          <div className="hero-microcopy">
            Every profile is crafted for trust, every booking is guided, and
            every interaction is intentionally elegant.
          </div>
          <div className="hero-card">
            <div className="hero-card__row">
              <span>Curated professionals</span>
              <strong>Clear booking flow</strong>
            </div>
            <div className="hero-card__row">
              <span>Premium experience</span>
              <strong>Secure payments</strong>
            </div>
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <div>
              <h2>{mode === "login" ? "Welcome back" : "Create account"}</h2>
              <p>
                {mode === "login"
                  ? "Sign in to keep booking with confidence."
                  : "Tell us who you are. We'll tailor the experience."}
              </p>
            </div>
            <div className="mode-toggle" role="tablist">
              <button
                className={mode === "login" ? "active" : ""}
                onClick={() => setMode("login")}
                type="button"
              >
                Log in
              </button>
              <button
                className={mode === "signup" ? "active" : ""}
                onClick={() => setMode("signup")}
                type="button"
              >
                Sign up
              </button>
            </div>
          </div>

          <div className="role-toggle">
            <button
              className={role === "customer" ? "active" : ""}
              onClick={() => setRole("customer")}
              type="button"
            >
              I’m a Customer
            </button>
            <button
              className={role === "professional" ? "active" : ""}
              onClick={() => setRole("professional")}
              type="button"
            >
              I’m a Professional
            </button>
          </div>

          <form className="form">
            {mode === "signup" && (
              <div className="field-row">
                <label>
                  Full name
                  <input
                    placeholder="Jordan Rivers"
                    type="text"
                    required
                    autoComplete="name"
                  />
                </label>
                <label>
                  Phone number
                  <input
                    placeholder="(555) 000-1122"
                    type="tel"
                    required
                    autoComplete="tel"
                  />
                </label>
              </div>
            )}

            <label>
              Email address
              <input
                placeholder="you@company.com"
                type="email"
                required
                autoComplete="email"
              />
            </label>

            <div className="field-row">
              <label>
                Password
                <input
                  placeholder="••••••••"
                  type="password"
                  required
                  autoComplete={
                    mode === "signup" ? "new-password" : "current-password"
                  }
                />
              </label>
              {mode === "signup" && (
                <label>
                  Confirm password
                  <input placeholder="••••••••" type="password" required />
                </label>
              )}
            </div>

            {mode === "signup" && (
              <>
                <div className="state-field">
                  <label>Location (US state)</label>
                  <div
                    className={`state-select ${focused ? "open" : ""}`}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                  >
                    <input
                      type="text"
                      placeholder="Search state"
                      value={stateQuery}
                      onChange={(event) => setStateQuery(event.target.value)}
                    />
                    <div className="state-options">
                      {filteredStates.map((state) => (
                        <button
                          key={state.code}
                          type="button"
                          onMouseDown={(event) => event.preventDefault()}
                          onClick={() => {
                            setStateQuery(`${state.name} (${state.code})`);
                            setFocused(false);
                          }}
                        >
                          {state.name}
                          <span>{state.code}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {role === "professional" && (
                  <>
                    <div className="field-row">
                      <label>
                        Service category
                        <input placeholder="Home cleaning" type="text" required />
                      </label>
                      <label>
                        Years of experience
                        <input placeholder="5" type="number" min="0" required />
                      </label>
                    </div>
                    <div className="field-row">
                      <label>
                        Service area (city)
                        <input placeholder="Los Angeles" type="text" required />
                      </label>
                      <label>
                        Typical hourly rate
                        <input placeholder="$65" type="text" required />
                      </label>
                    </div>
                    <label>
                      Portfolio / website
                      <input placeholder="https://..." type="url" />
                    </label>
                  </>
                )}

                <label className="checkbox">
                  <input type="checkbox" required />
                  I agree to the Terms & Privacy Policy
                </label>
              </>
            )}

            <button className="primary" type="submit">
              {mode === "login"
                ? "Log in to Vendure"
                : "Create my account"}
            </button>

            <div className="form-footer">
              <span>
                {mode === "login"
                  ? "New here?"
                  : "Already have an account?"}
              </span>
              <button
                type="button"
                className="link"
                onClick={() =>
                  setMode((prev) => (prev === "login" ? "signup" : "login"))
                }
              >
                {mode === "login" ? "Create one" : "Log in"}
              </button>
            </div>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;
