export type Source={title:string;url:string;content:string};
export async function searchRealTime(topic:string):Promise<Source[]>{
 const key=process.env.TAVILY_API_KEY?.trim(); if(!key)return[];
 try{
  const r=await fetch("https://api.tavily.com/search",{method:"POST",headers:{"Content-Type":"application/json",Authorization:`Bearer ${key}`},body:JSON.stringify({query:topic,search_depth:"basic",max_results:5,include_answer:false}),signal:AbortSignal.timeout(6000)});
  if(!r.ok)return[];
  const j=await r.json() as {results?:Array<{title?:string;url?:string;content?:string}>};
  return (j.results??[]).filter(x=>x.url&&x.title).slice(0,5).map(x=>({title:x.title!,url:x.url!,content:(x.content??"").slice(0,500)}));
 }catch{return[];}
}
