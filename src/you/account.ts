import { useEffect, useState } from "react";

export type Account = {
  id: number;
  email: string;
  role: "guest" | "talent" | "staff" | "promoter" | "full" | "owner";
};
export function openAccount() {
  window.dispatchEvent(new Event("open-account"));
}
export async function accountRequest<T>(
  path: string,
  body?: unknown,
): Promise<T> {
  const response = await fetch(
    path,
    body === undefined
      ? { cache: "no-store" }
      : {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(body),
        },
  );
  const data = await response.json().catch(() => null);
  if (!response.ok || data === null)
    throw new Error(
      data?.error || "The account server is unavailable. Try again.",
    );
  return data as T;
}
const demoSession="zaylist-2:demo-member-session";
export const hasDemoMember=()=>!!import.meta.env.VITE_PREVIEW && localStorage.getItem(demoSession)==="active";
export function setDemoMember(signedIn:boolean){
  if(!import.meta.env.VITE_PREVIEW)return;
  if(signedIn)localStorage.setItem(demoSession,"active");
  else localStorage.removeItem(demoSession);
  sessionChanged();
}
export async function getAccount() {
  if (import.meta.env.VITE_PREVIEW) return hasDemoMember() ? {id:-1,email:"demo@example.invalid",role:"guest" as const} : null;
  return (await accountRequest<{ account: Account | null }>("/api/auth/me"))
    .account;
}
export function useAccount() {
  const [account, setAccount] = useState<Account | null | undefined>(undefined);
  useEffect(() => {
    let active = true,
      sequence = 0;
    const refresh = () => {
      const current = ++sequence;
      getAccount()
        .then((row) => {
          if (active && current === sequence) setAccount(row);
        })
        .catch(() => {
          if (active && current === sequence) setAccount(undefined);
        });
    };
    refresh();
    window.addEventListener("account-changed", refresh);
    return () => {
      active = false;
      window.removeEventListener("account-changed", refresh);
    };
  }, []);
  return account;
}
const sessionKey = "zaylist-account-session-change";
window.addEventListener("storage", (event) => {
    if (event.key === sessionKey) window.location.reload();
  });
export function sessionChanged() {
  try {
    localStorage.setItem(sessionKey, crypto.randomUUID());
  } catch {
    /* private storage */
  }
  for (const name of [
    "account-changed",
    "inbox-changed",
    "you-profile-changed",
  ])
    window.dispatchEvent(new Event(name));
}
