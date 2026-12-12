import * as GlitzListing from "../src/components/ui/glitz-listing.jsx";
import { installProfile } from "./profile";
import { installStaff } from "./staff";
import { installDeck } from "./deck";
import { installAvatar } from "./avatar";
import { installWeather } from "./weather";
import { installInbox } from "./inbox";

installStaff();
installDeck();
installAvatar();
installWeather();
installInbox();
installProfile();
Object.assign(window, { GlitzListing });
