// REFERENCE header account control on the @theme tokens: "Log in" for a visitor; account
// link + log-out for a member. Correct and complete; per the skill's model you design your
// own on useMember. Mount client:only="react" — it reads browser session state.
import type { ComponentType, ReactNode } from "react";
import { useMember } from "../../hooks/members/useMember";

export interface LinkLikeProps {
  href: string;
  className?: string;
  children?: ReactNode;
}

const PlainLink = ({ href, className, children }: LinkLikeProps) => (
  <a href={href} className={className}>
    {children}
  </a>
);

export interface MemberMenuProps {
  accountHref?: string;
  LinkComponent?: ComponentType<LinkLikeProps>;
}

export default function MemberMenu({
  accountHref = "/account",
  LinkComponent = PlainLink,
}: MemberMenuProps) {
  const { member, loggedIn, loading, logout } = useMember();

  if (loading) {
    return (
      <span
        className="inline-block h-8 w-16 animate-pulse rounded-control bg-secondary"
        aria-hidden="true"
      />
    );
  }

  if (!loggedIn) {
    return (
      <a
        href="/login"
        className="rounded-control bg-primary px-4 py-1.5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
      >
        Log in
      </a>
    );
  }

  // The header is dark: light text and a clearly visible log-out button.
  const name = member?.displayName ?? "My account";
  return (
    <span className="flex items-center gap-3">
      <LinkComponent
        href={accountHref}
        className="flex items-center gap-2 text-sm font-medium text-[#F6F1EA] no-underline transition-colors hover:text-[#E8C77E]"
      >
        {member?.photoUrl ? (
          <img src={member.photoUrl} alt="" className="h-8 w-8 rounded-full object-cover" />
        ) : (
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#C8A865] text-xs font-semibold text-[#1C1726]" aria-hidden="true">
            {name.slice(0, 1).toUpperCase()}
          </span>
        )}
        <span className="hidden max-w-[10rem] truncate sm:inline">{name}</span>
        <span className="sr-only sm:hidden">{name}</span>
      </LinkComponent>
      <button
        type="button"
        onClick={() => void logout()}
        className="rounded border border-[#F6F1EA]/50 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#F6F1EA] transition-colors hover:border-[#E8C77E] hover:text-[#E8C77E]"
      >
        Log out
      </button>
    </span>
  );
}
