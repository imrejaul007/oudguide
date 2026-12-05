import { answerResponse } from '../../../lib/answer-feed.ts';

export const dynamic = 'force-static';

export function GET() {
  return answerResponse('ar');
}
