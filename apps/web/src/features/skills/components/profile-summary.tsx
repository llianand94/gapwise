import Link from 'next/link';
import { getSkills } from '../api';

/** Header hint: how much of the profile the analysis can rely on. */
export async function ProfileSummary() {
  let confirmed: number;
  try {
    confirmed = (await getSkills()).filter((skill) => skill.confirmed).length;
  } catch {
    return null; // the header must not break the page when the API is down
  }

  return (
    <Link href="/profile" className="text-sm text-slate-600 hover:text-slate-900">
      {confirmed} confirmed {confirmed === 1 ? 'skill' : 'skills'}
    </Link>
  );
}
