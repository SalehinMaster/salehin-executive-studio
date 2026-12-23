import type { LinkedInPostPreview } from "@/types/linkedin-post";
import { extractJsonFromText, parseLinkedInPost } from "@/lib/ai/validate-post";
import type { Source } from "@/lib/ai/tavily";
const SYSTEM=`You are an elite LinkedIn ghostwriter for founders, CEOs, and executives at Salehin Executive Studio. Return ONLY valid JSON {"hook":"...","body":"...","cta":"...","hashtags":["#Tag1","#Tag2","#Tag3","#Tag4","#Tag5"]}. Hook punchy, body 80-160 words scannable with \n, CTA natural, exactly 5 hashtags, no markdown. If sources are provided, use only their facts for current claims and do not invent statistics.`;
function prompt(topic:string,sources:Source[]){return `Generate a LinkedIn post/article draft about: ${topic}`+(sources.length?`\n\nReal-time sources (cite naturally, links added separately):\n${sources.map((s,i)=>`${i+1}. ${s.title} — ${s.content}`).join("\n")}`:"");}
function parse(text:string|undefined){const p=text?parseLinkedInPost(extractJsonFromText(text)):null;if(!p)throw new Error("bad AI output");return p;}
async function gemini(topic:string,sources:Source[]){
 const key=process.env.GEMINI_API_KEY?.trim();if(!key)throw new Error("no gemini");
 const model=process.env.GEMINI_MODEL??"gemini-2.5-flash-lite";
 const r=await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({systemInstruction:{parts:[{text:SYSTEM}]},contents:[{role:"user",parts:[{text:prompt(topic,sources)}]}],generationConfig:{temperature:.8,maxOutputTokens:1024,responseMimeType:"application/json"}}),signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw new Error(`gemini ${r.status}`);
 const j=await r.json() as any;return parse(j.candidates?.[0]?.content?.parts?.map((p:any)=>p.text??"").join(""));
}
async function openAiCompat(url:string,key:string|undefined,model:string,topic:string,sources:Source[]){
 if(!key?.trim())throw new Error("no key");
 const r=await fetch(url,{method:"POST",headers:{"Content-Type":"application/json",Authorization:"Bearer "+key},body:JSON.stringify({model,temperature:.8,max_tokens:1024,messages:[{role:"system",content:SYSTEM},{role:"user",content:prompt(topic,sources)}]}),signal:AbortSignal.timeout(15000)});
 if(!r.ok)throw new Error(`provider ${r.status}`);
 const j=await r.json() as any;return parse(j.choices?.[0]?.message?.content);
}
async function workersAi(topic:string,sources:Source[]){
 const {getCloudflareContext}=await import("@opennextjs/cloudflare");
 const {env}=await getCloudflareContext({async:true}) as any;
 if(!env?.AI?.run)throw new Error("no Workers AI binding");
 const out=await env.AI.run(process.env.WORKERS_AI_MODEL??"@cf/meta/llama-3.3-70b-instruct-fp8-fast",{messages:[{role:"system",content:SYSTEM},{role:"user",content:prompt(topic,sources)}],max_tokens:1400,temperature:.85});
 return parse(typeof out==="string"?out:out?.response);
}
export function isAiConfigured(){return Boolean(process.env.GEMINI_API_KEY||process.env.GROQ_API_KEY||process.env.OPENROUTER_API_KEY||process.env.OPENAI_API_KEY);}
export async function generateLinkedInPostWithAi(topic:string,sources:Source[]=[]):Promise<LinkedInPostPreview>{
 const attempts=[()=>gemini(topic,sources),()=>workersAi(topic,sources),()=>openAiCompat("https://api.groq.com/openai/v1/chat/completions",process.env.GROQ_API_KEY,process.env.GROQ_MODEL??"llama-3.3-70b-versatile",topic,sources),()=>openAiCompat("https://openrouter.ai/api/v1/chat/completions",process.env.OPENROUTER_API_KEY,process.env.OPENROUTER_MODEL??"meta-llama/llama-3.3-70b-instruct:free",topic,sources),()=>openAiCompat("https://api.openai.com/v1/chat/completions",process.env.OPENAI_API_KEY,process.env.OPENAI_MODEL??"gpt-4o-mini",topic,sources)];
 let last:unknown;for(const a of attempts){try{return await a();}catch(e){last=e;}}
 throw last instanceof Error?last:new Error("all providers failed");
}
