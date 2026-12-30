import { usePlans } from '../../hooks/pricing-plans/usePlans';
import SubscribeButton from './SubscribeButton';
import { imgAttrs } from '../../wix/media';
import { PLAN_IMAGE_RATIO } from '../../wix/pricing-plans/plans-core';
import type { PlanDetail, PlanSummary } from '../../wix/pricing-plans/types';
import { EmptyState } from '@components/common/States';
import styles from './WocraPlans.module.css';

/** Membership grid: every public Wix plan, prices and perks exactly as Wix returns them. */
export default function WocraPlansGrid({ emptyTitle, emptyBody, ...props }: { initialPlans?: PlanSummary[]; emptyTitle?: string; emptyBody?: string }) {
  const { plans, error } = usePlans(props);

  if (error && (!plans || plans.length === 0)) {
    return (
      <p className={styles.error} role="alert">
        Membership options couldn’t load. Please try again in a moment.
      </p>
    );
  }
  if (plans === null) {
    return (
      <ul className={styles.grid} aria-busy="true" aria-label="Loading membership options">
        {[0, 1, 2].map((i) => (
          <li key={i} className={styles.skeleton} />
        ))}
      </ul>
    );
  }
  if (plans.length === 0) {
    return (
      <EmptyState title={emptyTitle ?? 'Membership options are being updated'}>
        {emptyBody ?? 'Check back soon, or join the community list to hear when they open.'}
      </EmptyState>
    );
  }
  return (
    <ul className={styles.grid}>
      {plans.map((p) => (
        <li key={p.id} className={styles.card}>
          <a className={styles.name} href={`/plans/${encodeURIComponent(p.slug)}`}>
            {p.name}
          </a>
          <PriceBlock plan={p} />
          {p.description && <p className={styles.desc}>{p.description}</p>}
          {p.perks.length > 0 && (
            <ul className={styles.perks}>
              {p.perks.map((perk, i) => (
                <li key={i}>{perk}</li>
              ))}
            </ul>
          )}
          <div className={styles.cta}>
            <SubscribeButton plan={p} assignedText={null} />
          </div>
        </li>
      ))}
    </ul>
  );
}

function PriceBlock({ plan }: { plan: PlanSummary }) {
  return (
    <div className={styles.price}>
      <p>
        <span className={styles.amount}>{plan.price}</span>
        {!plan.free && plan.billing && <span className={styles.billing}> {plan.billing}</span>}
      </p>
      {plan.duration && <p className={styles.small}>Valid {plan.duration}</p>}
      {plan.fees.map((fee, i) => (
        <p key={i} className={styles.small}>
          + {fee.amount} {fee.name}
        </p>
      ))}
      {plan.freeTrialDays !== null && <p className={styles.small}>{plan.freeTrialDays}-day free trial</p>}
    </div>
  );
}

/** One plan's page: price first, the purchase control under it, then perks and terms. */
export function WocraPlanPitch({ plan }: { plan: PlanDetail }) {
  return (
    <div className={styles.pitch}>
      {plan.imageUrl && (
        <div className={styles.pitchMedia}>
          <img {...imgAttrs(plan.imageUrl, '(min-width: 768px) 50vw, 100vw', PLAN_IMAGE_RATIO)} alt={plan.name} />
        </div>
      )}
      <PriceBlock plan={plan} />
      <div className={styles.cta}>
        <SubscribeButton plan={plan} />
      </div>
      {plan.perks.length > 0 && (
        <ul className={styles.perks}>
          {plan.perks.map((perk, i) => (
            <li key={i}>{perk}</li>
          ))}
        </ul>
      )}
      {plan.termsAndConditions && (
        <div className={styles.terms}>
          <p className={styles.small}>Terms &amp; conditions</p>
          <p className={styles.termsText}>{plan.termsAndConditions}</p>
        </div>
      )}
    </div>
  );
}
