// Retired: visitors prepare and send enquiries through WhatsApp.
export function onRequest() {
  return new Response(JSON.stringify({error:'Email submission is no longer available. Please use the contact page to prepare a WhatsApp enquiry.'}), {status:410,headers:{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store'}});
}
