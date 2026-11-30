# Event permissions

Foundation Book 03 §03 defines nine powers for six event-list roles. Partial grants follow the four rules below.

| Event-list role | View list | Door scan | Edit list | Allocate comps | Set allowances | Grant drink comps | General message | VIP / talent messages | Push to followers / RSVPs |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Owner | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes |
| Full Zay'list Access | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Yes | Partial |
| Promoter | Yes | Yes | Yes | Partial | No | Partial | Yes | Yes | Partial |
| Staff | Yes | Yes | No | Partial | No | Partial | No | No | Partial |
| Talent | Yes | Yes | No | Partial | No | Partial | No | No | Partial |
| Guest | Partial | No | No | No | No | No | No | No | No |

1. Promoters, staff and talent allocate from their own assigned allowance. Owners and Full Access members control the pool, cap and draw.
2. The owner and Full Access members can grant drink privileges. Promoters, staff and talent may grant drinks only while they hold that revocable privilege.
3. Push follows the account. The platform owner has no cooldown. Other senders follow their account tier, including a venue owner acting on an event they own.
4. Guests see their own spot and pass in Personal. Access to the event list and scanner belongs to the working team.

Only the person who issued a comp can edit its guest name before its first successful scan. Checking a code, admitting the guest or redeeming a drink locks the name. The same name appears on the event roster, at the door and on newly opened or downloaded passes. Editing it preserves the recipient account, QR code and drink allowance.

The role preview in the server-backed Hub applies to one event at a time. Its read endpoint requires the actual owner of that event. The selected role determines which event instructions and controls are represented. A role preview carries no individual member's allowance, guest pass, contact details, or staffing assignments.

The Foundation matrix is pinned to [the permissions guideline](https://github.com/maxmackpdx-pride/zaylist-foundation-library/blob/173dfceb/public/design-system/guidelines/zaylist-permissions.html), blob `900e022d`. The event preview follows the [production role projection](https://github.com/maxmackpdx-pride/pdx-pride-guide/blob/f52cbfe5/client/src/lib/hubRolePreview.ts) and [owner control](https://github.com/maxmackpdx-pride/pdx-pride-guide/blob/f52cbfe5/client/src/components/zaylist/HubRolePreviewBar.tsx).
