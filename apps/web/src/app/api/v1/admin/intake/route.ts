import { NextResponse } from 'next/server';
import { requireOperator } from '@/lib/operator-auth';
import { checkApiRequest, apiErrorResponse } from '@/lib/api-errors';
import { readJsonBody } from '@/lib/request-body';
import { listIntakeRequests, readIntakeRequest, updateIntakeState, type IntakeState } from '@/lib/private-intake';

export const dynamic = 'force-dynamic';

/** Operator-only review queue. Lists omit PII; detail reads are audited. */
export async function GET(request: Request) {
  try {
    const denied = await requireOperator();
    if (denied) return denied;
    const url = new URL(request.url);
    const id = url.searchParams.get('id');
    if (id) {
      if (!/^[0-9a-f-]{36}$/i.test(id)) return NextResponse.json({error:'Invalid request reference'},{status:400});
      const record = await readIntakeRequest(id);
      return NextResponse.json({request:record},{status:record?200:404,headers:{'Cache-Control':'private, no-store'}});
    }
    const state = url.searchParams.get('state');
    if (state && !['received','in_review','resolved','rejected'].includes(state)) return NextResponse.json({error:'Invalid review state'},{status:400});
    return NextResponse.json({requests:await listIntakeRequests(state as IntakeState | undefined)},{headers:{'Cache-Control':'private, no-store'}});
  } catch (error) { return apiErrorResponse(error); }
}

export async function PATCH(request: Request) {
  try {
    const unsafe = checkApiRequest(request);
    if (unsafe) return unsafe;
    const denied = await requireOperator();
    if (denied) return denied;
    const body = await readJsonBody(request) as {id?: string; state?: IntakeState};
    if(body && 'publication' in body && typeof body.id==='string' && /^[0-9a-f-]{36}$/i.test(body.id)){
      const {publishCommunity}=await import('@/lib/community');
      const updated=await publishCommunity(body.id,body.publication);
      return NextResponse.json({updated},{status:updated?200:400,headers:{'Cache-Control':'private, no-store'}});
    }
    if (!body?.id || !/^[0-9a-f-]{36}$/i.test(body.id) ||
      !body.state || !['in_review','resolved','rejected'].includes(body.state)) {
      return NextResponse.json({error:'Valid id and review state required'},{status:400});
    }
    const updated = await updateIntakeState(body.id,body.state);
    return NextResponse.json({updated},{status:updated?200:404,headers:{'Cache-Control':'private, no-store'}});
  } catch (error) { return apiErrorResponse(error); }
}
