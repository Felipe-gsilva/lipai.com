import React, { useState } from 'react';
import type { TeamMember } from '../../data/team';
import { getAvatarCandidates } from '../../data/people';

/**
 * Remembers, per member, which candidate index last worked (or that none did) so the
 * failing sources are not re-requested every time a card re-mounts during navigation.
 */
const resolvedIndex = new Map<string, number>();

export interface MemberAvatarProps {
  member: TeamMember;
  /** Classes for the <img> element. */
  className?: string;
  /** Rendered when the member has no portrait source, or every source failed to load. */
  fallback: React.ReactNode;
}

export const MemberAvatar: React.FC<MemberAvatarProps> = ({
  member,
  className = '',
  fallback,
}) => {
  const candidates = getAvatarCandidates(member);
  const [index, setIndex] = useState(() => resolvedIndex.get(member.id) ?? 0);

  if (index >= candidates.length) {
    return <>{fallback}</>;
  }

  return (
    <img
      key={candidates[index]}
      src={candidates[index]}
      alt={member.name}
      className={className}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onLoad={() => resolvedIndex.set(member.id, index)}
      onError={() => {
        resolvedIndex.set(member.id, index + 1);
        setIndex(index + 1);
      }}
    />
  );
};
