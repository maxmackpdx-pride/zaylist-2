import { AccountAccess } from "./AccountReview";
import { useAccount } from "./account";
import type { CSSProperties } from "react";
import type { Nav } from "../store";
import FormCard from "../components/dropins/FormCard";
import EditProfile from "./EditProfile";
import SettingsPage from "./SettingsPage";
import SchedulePage from "./SchedulePage";
import HeartsPage from "./HeartsPage";
import PostsPage from "./PostsPage";
import { YouIdentity, YouNav, useMe } from "./shared";
import "./you.css";

export type YouPage = "edit-profile" | "settings" | "schedule" | "hearts" | "posts";

const TITLES: Record<YouPage, string> = {
  "edit-profile": "Edit Profile",
  settings: "Settings",
  schedule: "My Schedule",
  hearts: "My Hearts",
  posts: "My Posts",
};

// The You pages: full-screen overlays under the shared overlay law — own
// title + close, no worldmark, spectrum seam under the header. The shell
// owns the avatar menu that lands here; this module owns the pages.
// `nav` is optional: when the shell passes it, list rows deep-link into
// events / places / destinations; without it rows render read-only.
export default function YouOverlay({
  page,
  onClose,
  onNavigate,
  nav,
}: {
  page: YouPage;
  onClose: () => void;
  onNavigate: (page: YouPage) => void;
  nav?: Nav;
}) {
  const { me, refresh } = useMe();
  const account=useAccount();
  const personal=!!import.meta.env.VITE_PREVIEW || !!account;
  const counts = me?.counts ?? null;

  if(page==="edit-profile" && personal)return <FormCard title="Edit profile" initiallyOpen onClose={onClose}><EditProfile onSaved={refresh}/></FormCard>;
  return (
    <div className="overlay you-overlay" role="dialog" aria-label={TITLES[page]}>
      <header
        className="overlay-header"
        style={{ "--overlay-accent": "var(--violet)" } as CSSProperties}
      >
        <span className="overlay-title display">{TITLES[page]}</span>
        <button type="button" className="overlay-close" onClick={onClose} aria-label="Close">
          ✕
        </button>
      </header>
      <hr className="seam you-seam" />
      <div className="overlay-body you-body">
        {personal ? <><YouIdentity profile={me?.profile ?? null} />
        <YouNav page={page} counts={counts} onNavigate={onNavigate} />
        {page === "settings" && <SettingsPage />}
        {page === "schedule" && <SchedulePage nav={nav} />}
        {page === "hearts" && <HeartsPage nav={nav} />}
        {page === "posts" && <PostsPage />}</> :
        <AccountAccess page={TITLES[page]}/>}
      </div>
    </div>
  );
}
