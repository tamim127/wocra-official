import { WixForm } from '@components/common/WixForm';
import type { FormDto } from '../../../wix/forms/types';
import styles from './SignupSection.module.css';

interface SignupSectionProps {
  id?: string;
  heading: string;
  headingAccent: string;
  lead: string;
  logoSrc: string;
  privacyHref: string;
  /** The Wix form this band renders (config/wixForms.ts). */
  formId: string;
  /** Server-fetched schema; omitted → the island loads it. */
  initialForm?: FormDto;
}

/**
 * "You are not alone." community signup band (mockup layout). The fields are the live Wix
 * form's, so the owner changes them in the dashboard; the submit goes to Wix Forms.
 */
export function SignupSection({ id, heading, headingAccent, lead, logoSrc, privacyHref, formId, initialForm }: SignupSectionProps) {
  return (
    <section id={id} className={styles.section}>
      <img src={logoSrc} alt="" width={640} height={363} className={styles.watermark} loading="lazy" aria-hidden="true" />
      <div className={styles.inner}>
        <div className={styles.copy}>
          <h2 className={styles.heading}>
            {heading} <em>{headingAccent}</em>
          </h2>
          <p className={styles.lead}>{lead}</p>
        </div>

        <div className={styles.formCol}>
          <WixForm formId={formId} initialForm={initialForm} tone="dark" fallbackSubmitText="Join Our Community" privacyHref={privacyHref} />
        </div>
      </div>
    </section>
  );
}
