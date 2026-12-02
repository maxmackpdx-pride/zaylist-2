import { useState } from "react";
import { request, useResource, staticPreview } from "../community/client";
import FormCard from "../components/dropins/FormCard";

export default function DarkAppeals() {
  const { data, refresh } = useResource<{ id: number; rule: string; appealed: number }[]>(
    staticPreview ? null : "/api/feedback/dark-decisions",
  );
  const [error, setError] = useState(""),
    [busy, setBusy] = useState(false);
  if (!data?.length) return null;
  return (
    <section>
      <h3>Your moderation decisions</h3>
      {data.map((d) => (
        <article key={d.id}>
          <p>
            Decision {d.id} · {d.rule.split(" — ")[0]}
          </p>
          {d.appealed ? (
            <p>Your appeal is in your system inbox.</p>
          ) : (
            <FormCard title={"Appeal decision " + d.id}>
              <form
                className="community-form"
                onSubmit={async (e) => {
                  e.preventDefault();
                  if (busy) return;
                  const body = new FormData(e.currentTarget).get("body");
                  setBusy(true);
                  setError("");
                  try {
                    await request("/api/feedback/dark-decisions/" + d.id + "/appeal", "POST", { body });
                    refresh();
                  } catch (e) {
                    setError((e as Error).message);
                  } finally {
                    setBusy(false);
                  }
                }}
              >
                <label>
                  Why should a reviewer reconsider?
                  <textarea name="body" required maxLength={2000} />
                </label>
                <button className="btn-word" disabled={busy}>
                  Send appeal
                </button>
                {error && <p role="alert">{error}</p>}
              </form>
            </FormCard>
          )}
        </article>
      ))}
    </section>
  );
}
