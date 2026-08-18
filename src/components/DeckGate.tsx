import { useState } from "react";
import iunuLogo from "@/assets/iunu-logo-white.png";

interface DeckGateProps {
  onAccessGranted: (viewerId: string, email: string) => void;
  deckKey?: string;
}

export default function DeckGate({ onAccessGranted, deckKey }: DeckGateProps) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim().replace(/\s+/g, " ");
    const trimmedEmail = email.trim().toLowerCase();

    if (!trimmedName || !trimmedEmail) {
      setError("Please fill in both fields.");
      return;
    }
    if (trimmedName.length < 2 || trimmedName.length > 100) {
      setError("Please enter your full name.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError("Please enter a valid email address.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      // Client-side gate: capture the viewer, store locally, grant access.
      // View logging / block-list can be re-enabled once a Supabase project
      // is connected in Lovable (edge function "check-viewer").
      const vid = crypto.randomUUID();
      sessionStorage.setItem("deck_access", "true");
      sessionStorage.setItem("deck_viewer_id", vid);
      sessionStorage.setItem("deck_viewer_name", trimmedName);
      sessionStorage.setItem("deck_viewer_email", trimmedEmail);
      onAccessGranted(vid, trimmedEmail);
    } catch (err: any) {
      setError("Something went wrong. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[hsl(var(--slide-dark))] flex items-center justify-center p-6">
      <div className="absolute inset-0 slide-ambient-glow opacity-50" />
      <div className="relative z-10 w-full max-w-md">
        <div className="flex justify-center mb-10">
          <img src={iunuLogo} alt="IUNU" className="h-10 opacity-80" />
        </div>
        <div className="bg-[hsl(var(--slide-dark-surface))] border border-[hsl(var(--slide-warm-gray)/0.2)] rounded-2xl p-8 backdrop-blur-xl">
          <h1 className="font-display font-bold text-2xl text-[hsl(var(--slide-cream))] mb-2 text-center">
            IUNU LUNA <span className="text-[hsl(var(--slide-cream)/0.4)]">(Confidential)</span>
          </h1>
          <p className="text-[hsl(var(--slide-cream)/0.5)] text-sm text-center mb-8">
            Enter your details to view the presentation
          </p>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="deck-viewer-name" className="block text-xs font-display text-[hsl(var(--slide-cream)/0.4)] uppercase tracking-widest mb-2">
                Full Name
              </label>
              <input
                id="deck-viewer-name"
                type="text"
                name="full-name"
                autoComplete="name"
                inputMode="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Jane Smith"
                className="w-full bg-[hsl(var(--slide-dark))] border border-[hsl(var(--slide-warm-gray)/0.2)] rounded-xl px-4 py-3 text-[hsl(var(--slide-cream))] placeholder:text-[hsl(var(--slide-cream)/0.2)] focus:outline-none focus:border-[hsl(var(--slide-amber))] focus:ring-1 focus:ring-[hsl(var(--slide-amber)/0.3)] transition-colors font-display"
                maxLength={100}
              />
            </div>
            <div>
              <label htmlFor="deck-viewer-email" className="block text-xs font-display text-[hsl(var(--slide-cream)/0.4)] uppercase tracking-widest mb-2">
                Email Address
              </label>
              <input
                id="deck-viewer-email"
                type="email"
                name="email"
                autoComplete="email"
                inputMode="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="jane@example.com"
                className="w-full bg-[hsl(var(--slide-dark))] border border-[hsl(var(--slide-warm-gray)/0.2)] rounded-xl px-4 py-3 text-[hsl(var(--slide-cream))] placeholder:text-[hsl(var(--slide-cream)/0.2)] focus:outline-none focus:border-[hsl(var(--slide-amber))] focus:ring-1 focus:ring-[hsl(var(--slide-amber)/0.3)] transition-colors font-display"
                maxLength={255}
              />
            </div>
            {error && (
              <p className="text-red-400 text-sm text-center">{error}</p>
            )}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[hsl(var(--slide-amber))] hover:bg-[hsl(var(--slide-amber-glow))] text-[hsl(var(--slide-dark))] font-display font-semibold py-3 rounded-xl transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-2"
            >
              {loading ? "Loading..." : "View Deck →"}
            </button>
          </form>
          <p className="text-[hsl(var(--slide-cream)/0.25)] text-xs text-center mt-6">
            Confidential · For authorized recipients only
          </p>
        </div>
      </div>
    </div>
  );
}
