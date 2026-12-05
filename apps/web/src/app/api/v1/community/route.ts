import {submitPrivateIntake} from '@/lib/intake-route';
export async function POST(request:Request){return submitPrivateIntake(request,'community')}
