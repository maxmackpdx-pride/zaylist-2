import { useState } from "react";
import { AccessMessage } from "../community/Controls";
import { useResource } from "../community/client";
import { ActionForm, Fold } from "./PassForms";

type Procedure = { id: number; title: string; body: string; audience: string };
type Operations = {
  owner: boolean;
  editProcedures: boolean;
  ended: boolean;
  edition?: string;
  tasks: { id: number; title: string; handle: string; done: number; mine: number }[];
  roster: { member: number; handle: string }[];
  templates: { id: number; title: string }[];
  procedures: Procedure[];
};
const audiences: Record<string, string> = {
  team: "Event team",
  full: "Full access",
  promoter: "Promoters",
  staff: "Staff",
  talent: "Talent",
};

function ProcedureForm({
  path,
  onSaved,
  existing,
}: {
  path: string;
  onSaved: () => void;
  existing?: Procedure;
}) {
  return (
    <ActionForm
      path={path + "/procedure"}
      button="Save procedure"
      build={(f) => ({ title: f.get("title"), body: f.get("body"), audience: f.get("audience") })}
      done={onSaved}
    >
      <label>
        Procedure title
        <input name="title" required readOnly={!!existing} maxLength={120} defaultValue={existing?.title} />
      </label>
      <label>
        Visible to
        {existing ? (
          <>
            <span>{audiences[existing.audience]}</span>
            <input type="hidden" name="audience" value={existing.audience} />
          </>
        ) : (
          <select name="audience">
            {Object.entries(audiences).map(([id, label]) => (
              <option key={id} value={id}>
                {label}
              </option>
            ))}
          </select>
        )}
      </label>
      <label>
        Instructions
        <textarea name="body" required maxLength={4000} defaultValue={existing?.body} />
      </label>
    </ActionForm>
  );
}

export default function PartyOperations({ id, onChanged }: { id: number; onChanged: () => void }) {
  const path = "/api/passes/team/" + id + "/operations";
  const ops = useResource<Operations>(path, true);
  const [editing, setEditing] = useState<number | null>(null);
  if (!ops.data) return <AccessMessage error={ops.error} retry={ops.refresh} />;
  const data = ops.data;
  const refresh = () => {
    ops.refresh();
    onChanged();
  };
  return (
    <section aria-label="Party operations">
      {data.edition && <p>Saved party · {data.edition}</p>}
      <h3 className="hub-section-title eyebrow">{data.owner ? "Team tasks" : "My tasks"}</h3>
      {!data.tasks.length && <p>No assigned tasks.</p>}
      {data.tasks.map((task) => (
        <div key={task.id} className="pass-entry">
          <b>{task.title}</b>
          <p>
            @{task.handle} · {task.done ? "Complete" : "Assigned"}
          </p>
          {!!task.mine && !task.done && !data.ended && (
            <ActionForm
              path={path + "/complete"}
              button="Mark complete"
              build={() => ({ task: task.id })}
              done={refresh}
            />
          )}
        </div>
      ))}
      {data.owner &&
        !data.ended &&
        (data.roster.length ? (
          <Fold name="Assign a task">
            <ActionForm
              path={path + "/assign"}
              button="Assign task"
              build={(f) => ({ title: f.get("title"), member: Number(f.get("member")) })}
              done={refresh}
            >
              <label>
                Task
                <input required maxLength={180} name="title" />
              </label>
              <label>
                Assigned to
                <select name="member">
                  {data.roster.map((p) => (
                    <option value={p.member} key={p.member}>
                      @{p.handle}
                    </option>
                  ))}
                </select>
              </label>
            </ActionForm>
          </Fold>
        ) : (
          <p>Add a member under Team and allowances to assign a task.</p>
        ))}
      <h3 className="hub-section-title eyebrow">Operating procedures</h3>
      {!data.procedures.length && <p>No procedures available.</p>}
      {data.procedures.map((p) => (
        <Fold key={p.id} name={p.title}>
          <p>{audiences[p.audience]}</p>
          <p style={{ whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{p.body}</p>
          {data.editProcedures && !data.ended && (
            <>
              <button className="btn-word" onClick={() => setEditing(editing === p.id ? null : p.id)}>
                {editing === p.id ? "Cancel" : "Edit procedure"}
              </button>
              {editing === p.id && (
                <ProcedureForm
                  path={path}
                  existing={p}
                  onSaved={() => {
                    setEditing(null);
                    refresh();
                  }}
                />
              )}
              <ActionForm
                path={path + "/remove-procedure"}
                button="Remove procedure"
                confirm={"Remove " + p.title + " from this event?"}
                build={() => ({ procedure: p.id })}
                done={refresh}
              />
            </>
          )}
        </Fold>
      ))}
      {data.editProcedures && !data.ended && (
        <Fold name="Add procedure">
          <ProcedureForm path={path} onSaved={refresh} />
        </Fold>
      )}
      {data.owner && !data.ended && (
        <Fold name="Saved parties">
          <p>Save this edition’s guest limit, guest messages and operating procedures for another date.</p>
          <ActionForm
            path={path + "/save-party"}
            button="Save party template"
            build={(f) => ({ title: f.get("title") })}
            done={refresh}
          >
            <label>
              Saved party name
              <input name="title" required maxLength={100} defaultValue={data.edition} />
            </label>
          </ActionForm>
          {!data.edition && data.templates.length > 0 && (
            <ActionForm
              path={path + "/apply-party"}
              button="Use for this edition"
              confirm="Copy the saved guest limit, guest messages and procedures into this edition?"
              build={(f) => ({ template: Number(f.get("template")) })}
              done={refresh}
            >
              <label>
                Choose saved party
                <select name="template">
                  {data.templates.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.title}
                    </option>
                  ))}
                </select>
              </label>
            </ActionForm>
          )}
        </Fold>
      )}
    </section>
  );
}
