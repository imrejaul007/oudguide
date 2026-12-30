type Receipt={kind:'quick'|'detailed';id:string;locale:string;email:string;ip:string};
type Allow=(subject:string)=>Promise<boolean>;

// No form text, receipt tokens, supplier contacts or attachments in email.
export async function sendReceipt(r:Receipt,allow:Allow,transport:typeof fetch=fetch){
  const key=process.env.RESEND_API_KEY;
  const from=process.env.RFQ_FROM_EMAIL;
  if(!key || !from) return 'unconfigured';
  if(!/^[^\s,@;<>]+@[^\s,@;<>]+\.[^\s,@;<>]+$/.test(r.email) ||
     r.email.length>254 || /\.(invalid|test|example)$/i.test(r.email))return 'skipped';
  try{
    if(!await allow('receipt:ip:'+r.ip) ||
       !await allow('receipt:email:'+r.email.toLowerCase()))return 'limited';
    const ar=r.locale==='ar';
    const reference=r.id.slice(-6).toUpperCase();
    const subject=ar?'دليل العود | استلمنا طلب عرض السعر':'Oud Guide | Quote request received';
    const text=ar?
      'استلمنا طلبك للمراجعة. آخر ست خانات من رقم الطلب هي ⁦'+reference+'⁩. هذه رسالة استلام فقط. لم يُعتمد أي سعر أو طلب شراء. إذا لم ترسل الطلب، فتجاهل الرسالة.':
      'We received your quote request for review. Your reference ends in '+reference+'. This receipt does not confirm a price or place an order. If you did not submit this request, please ignore this email.';
    const response=await transport('https://api.resend.com/emails',{
      method:'POST',headers:{Authorization:'Bearer '+key,'Content-Type':'application/json',
        'Idempotency-Key':'oudguide/'+r.kind+'/'+r.id},
      body:JSON.stringify({from,to:[r.email],subject,text}),signal:AbortSignal.timeout(5000)
    });
    return response.ok?'accepted':'failed';
  }catch{return 'failed'}
}
