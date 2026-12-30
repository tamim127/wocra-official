// Wix Groups (community) — read-only group list for the public /groups page.
// Transport over the shared visitor client (wixFetch). Endpoint from the Wix Groups reference:
//   POST /social-groups-proxy/groups/v2/groups/query
// Posts and comments of a group are NOT read here: their query endpoint is not confirmed yet.
// Errors propagate to the page, which shows its error state; nothing is invented.
import { wixFetch } from "../sdk";

export interface GroupSummary {
  id: string;
  name: string;
  description: string;
  privacy: string;
  membersCount: number;
}

interface RawGroup {
  id?: string;
  name?: string;
  description?: string;
  privacyStatus?: string;
  membersCount?: number;
  slug?: string;
}

export async function fetchGroups(limit = 100): Promise<GroupSummary[]> {
  const res = await wixFetch("/social-groups-proxy/groups/v2/groups/query", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ query: { paging: { limit } } }),
  });
  if (!res.ok) throw new Error(`groups: query failed (${res.status})`);
  const body = (await res.json()) as { groups?: RawGroup[] };
  return (body.groups ?? [])
    .filter((g) => g.id && g.name)
    .map((g) => ({
      id: g.id!,
      name: g.name!,
      description: g.description ?? "",
      privacy: g.privacyStatus ?? "",
      membersCount: g.membersCount ?? 0,
    }));
}
