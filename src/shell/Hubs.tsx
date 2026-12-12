import GlitzMarket from "../market/GlitzMarket";
import type { MarketTarget } from "../market/data";
import NeedzHub from "../needz/Directory";
import type { HubName, Nav } from "../store";
import PassWallet from "../passes/PassWallet";
import Scenez from "../community/Scenez";
// The shell supplies the common hero, wheel, inbox and profile controls.
export default function HubContent({hub, nav, initialSection, pendingMarket, clearPendingMarket, pendingPassId, clearPendingPass}: {
  nav:Nav;
  initialSection?:string;
  hub: Exclude<HubName, "mizzed">;
  pendingMarket?: MarketTarget | null;
  clearPendingMarket?: () => void;
  pendingPassId?: string | null;
  clearPendingPass?: () => void;
}) {
  switch (hub) {
    case "scenez": return <Scenez nav={nav}/>;
    case "hub": return <PassWallet nav={nav} initialSection={initialSection} pendingPassId={pendingPassId} clearPendingPass={clearPendingPass} />;
    case "needz": return <NeedzHub nav={nav}/>;
    case "glitz": return <GlitzMarket pendingMarket={pendingMarket} clearPendingMarket={clearPendingMarket} />;
  }
}
