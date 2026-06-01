import { useState } from "react";
import { useListSubmissions } from "@workspace/api-client-react";
import type { Submission } from "@workspace/api-client-react";

function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function DetailList({ details }: { details: Submission["details"] }) {
  if (!details || typeof details !== "object") return null;
  const entries = Object.entries(details);
  if (entries.length === 0) return null;
  return (
    <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 text-sm">
      {entries.map(([key, value]) => (
        <div key={key} className="contents">
          <dt className="text-[#8A8276] capitalize">{key}</dt>
          <dd className="text-[#1C1C1C]">{String(value)}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function Admin() {
  const [passwordInput, setPasswordInput] = useState("");
  const [password, setPassword] = useState<string | null>(null);

  const query = useListSubmissions<Submission[]>({
    query: {
      queryKey: ["/api/submissions", password],
      enabled: password !== null,
      retry: false,
    },
    request: password
      ? { headers: { Authorization: `Bearer ${password}` } }
      : undefined,
  });

  const unauthorized =
    query.isError &&
    (query.error as { status?: number } | undefined)?.status === 401;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setPassword(passwordInput);
  }

  const showLogin = password === null || unauthorized;

  return (
    <div className="min-h-screen px-6 py-24 max-w-5xl mx-auto">
      <header className="mb-12">
        <p className="text-xs tracking-[0.3em] uppercase text-[#BFA37A]">
          Private
        </p>
        <h1 className="mt-2 text-4xl font-light tracking-tight">Submissions</h1>
      </header>

      {showLogin ? (
        <form onSubmit={handleSubmit} className="max-w-sm">
          <label
            htmlFor="admin-password"
            className="block text-sm text-[#8A8276] mb-2"
          >
            Enter password to view submissions
          </label>
          <input
            id="admin-password"
            type="password"
            value={passwordInput}
            onChange={(e) => setPasswordInput(e.target.value)}
            autoComplete="current-password"
            autoFocus
            className="w-full border border-[#D8D2C6] bg-white px-4 py-3 text-[#1C1C1C] outline-none focus:border-[#BFA37A] transition-colors"
            placeholder="••••••••"
          />
          {unauthorized && (
            <p className="mt-3 text-sm text-red-600">
              Incorrect password. Please try again.
            </p>
          )}
          <button
            type="submit"
            className="mt-5 bg-[#1C1C1C] text-white px-6 py-3 text-sm tracking-wide uppercase hover:bg-[#333] transition-colors"
          >
            Unlock
          </button>
        </form>
      ) : query.isLoading ? (
        <p className="text-[#8A8276]">Loading submissions…</p>
      ) : query.isError ? (
        <p className="text-red-600">
          Something went wrong loading submissions. Please try again.
        </p>
      ) : !query.data || query.data.length === 0 ? (
        <p className="text-[#8A8276]">No submissions yet.</p>
      ) : (
        <div className="space-y-6">
          <p className="text-sm text-[#8A8276]">
            {query.data.length} submission
            {query.data.length === 1 ? "" : "s"}
          </p>
          {query.data.map((s) => (
            <article
              key={s.id}
              className="border border-[#E5E0D6] bg-white p-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-xs tracking-[0.2em] uppercase text-[#BFA37A]">
                  {s.type === "custom_order"
                    ? "Custom Order"
                    : "Private Viewing"}
                </span>
                <time className="text-sm text-[#8A8276]">
                  {formatDate(s.createdAt)}
                </time>
              </div>
              <h2 className="mt-3 text-xl font-light">{s.name}</h2>
              <a
                href={`mailto:${s.email}`}
                className="text-sm text-[#BFA37A] hover:underline"
              >
                {s.email}
              </a>
              <DetailList details={s.details} />
              {s.message && (
                <p className="mt-4 whitespace-pre-wrap text-sm text-[#3A3A3A] border-t border-[#E5E0D6] pt-4">
                  {s.message}
                </p>
              )}
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
