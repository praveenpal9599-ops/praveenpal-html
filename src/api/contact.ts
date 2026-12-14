export type Inquiry = { name:string; email:string; company:string; role:string; phone:string; interest:string; context:string; consent:boolean };
export type InquiryResult = { mode:'submitted'|'draft'; message:string };

// Web3Forms emails each inquiry, so the static site needs no backend of its own.
// The access key is meant to be public; override it with VITE_WEB3FORMS_ACCESS_KEY in .env if needed.
const WEB3FORMS_ENDPOINT='https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY=import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || 'e6227c1c-c65b-4160-8fcf-134824844d18';

export async function submitInquiry(inquiry:Inquiry,signal?:AbortSignal):Promise<InquiryResult>{
  const formData=new FormData();
  formData.append('access_key',WEB3FORMS_ACCESS_KEY);
  formData.append('subject',`New website inquiry from ${inquiry.name} (${inquiry.company})`);
  formData.append('from_name','Bizhawkz Website');
  formData.append('name',inquiry.name);
  formData.append('email',inquiry.email);
  formData.append('company',inquiry.company);
  formData.append('role',inquiry.role||'-');
  formData.append('phone',inquiry.phone||'-');
  formData.append('interest',inquiry.interest);
  formData.append('message',inquiry.context);
  formData.append('privacy_consent',inquiry.consent?'Yes':'No');

  let data:{success?:boolean;message?:string};
  try{
    const response=await fetch(WEB3FORMS_ENDPOINT,{method:'POST',headers:{Accept:'application/json'},body:formData,signal});
    data=await response.json();
  }catch(error){
    if(error instanceof Error&&error.name==='AbortError')throw error;
    throw new Error('We could not reach the submission service. Please check your connection and try again. Your details are still in the form.');
  }
  if(!data.success)throw new Error(data.message?`We could not send your inquiry: ${data.message}`:'We could not send your inquiry. Please try again. Your details are still in the form.');
  return {mode:'submitted',message:'Your inquiry has been submitted. Thank you for sharing what you have in mind.'};
}

export function downloadInquiry(inquiry:Inquiry){const url=URL.createObjectURL(new Blob([JSON.stringify(inquiry,null,2)],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='bizhawkz-inquiry.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);}
