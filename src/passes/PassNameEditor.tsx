import FormCard from "../components/dropins/FormCard";
import { useEffect, useState, type FormEvent } from "react";
import { reasonText, request } from "../community/client";

type Props = {
  path: string;
  spot?: number;
  name: string;
  allowed: boolean;
  refresh: () => void;
  report: (message: string) => void;
};

export default function PassNameEditor({path, spot, name, allowed, refresh, report}:Props) {
  const [draft, setDraft] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!allowed && draft !== null && !busy) {
      setDraft(null);
      report("This guest pass can no longer be renamed.");
    }
  }, [allowed, draft, busy, report]);

  async function save(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const value = draft?.trim();
    if (!allowed || busy || !value) return;
    setBusy(true);
    try {
      await request(path, "POST", {action:"rename", name:value, spot});
      setDraft(null);
      report("Guest pass name updated.");
      refresh();
    } catch (error) {
      const {status} = error as {status?:number};
      report(reasonText(error));
      if (status===409 || status===403 || status===404) {
        setDraft(null);
        refresh();
      }
    } finally {
      setBusy(false);
    }
  }
  if (!allowed) return null;
  if (draft === null) return <button type="button" className="btn-word" onClick={() => {
    report("");
    setDraft(name);
  }}>Rename guest pass</button>;

  return <FormCard title="Rename guest pass" initiallyOpen onClose={()=>setDraft(null)}><form className="pass-form" onSubmit={save}>
    <label>Name on guest pass
      <input autoFocus required value={draft} autoComplete="off" onChange={event => {
        const value = event.currentTarget.value;
        const length = [...value.trim()].length;
        event.currentTarget.setCustomValidity(length===0 || length>80 ? "Enter a name of 1 to 80 characters." : "");
        setDraft(value);
      }}/>
    </label>
    <div className="pass-actions">
      <button type="submit" className="btn-word" disabled={busy}>{busy ? "Saving…" : "Save name"}</button>

    </div>
  </form></FormCard>;
}
