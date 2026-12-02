import { submitPrivateIntake } from '@/lib/intake-route';
/** Durable, encrypted intake: no simulated submission receipts. */
export async function POST(request: Request) {
  return submitPrivateIntake(request, 'correction');
}
