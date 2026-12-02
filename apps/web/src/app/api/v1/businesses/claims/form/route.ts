import { submitPrivateIntake } from '@/lib/intake-route';

/** An ownership claim enters a private review queue, never auto-grants privileges. */
export async function POST(request: Request) {
  return submitPrivateIntake(request,'claim');
}
