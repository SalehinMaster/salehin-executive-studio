import type { LinkedInPostPreview } from "@/types/linkedin-post";

export const demoSuggestions = [
  "AI content systems for founders",
  "B2B pipeline on LinkedIn",
  "Executive personal branding",
] as const;

export const initialLinkedInPreview: LinkedInPostPreview = {
  hook:
    "Most founders are still writing LinkedIn posts manually in 2026.\n\nThat's a $50K/year mistake.",
  body:
    "The leaders winning inbound aren't \"more creative.\"\n\nThey run content like infrastructure:\n→ Voice-calibrated AI pipelines\n→ Proof-led narratives\n→ Consistent authority cadence\n\nWhen your expertise compounds in public, buyers arrive pre-sold.\n\nYou don't need more hours. You need a system that ships while you build.",
  cta: "Want the exact workflow we install for CEOs?\n\nComment SYSTEM — I'll send the blueprint.",
  hashtags: [
    "#PersonalBranding",
    "#Founders",
    "#AIContent",
    "#LinkedInGrowth",
    "#ExecutivePresence",
  ],
};

export function serializePostContent(post: LinkedInPostPreview): string {
  return JSON.stringify(post);
}

export function generateDemoPost(topic:string):LinkedInPostPreview{
 const t=topic.trim().replace(/\s+/g," ");const low=t.toLowerCase();
 const hash=[...low].reduce((a,c)=>a+c.charCodeAt(0),0);
 const cat=/linkedin|profile|headline|personal brand/.test(low)?"profile":/ceo|leadership|leader|manager|executive/.test(low)?"leadership":/\bai\b|artificial|automation|technology|tech/.test(low)?"ai":/sales|b2b|pipeline|client|revenue|marketing/.test(low)?"growth":/hiring|team|culture|employee/.test(low)?"people":"business";
 const data:Record<string,{hooks:string[];what:string;why:string;steps:string[];mistake:string;cta:string[];tags:string[]}>={
 profile:{hooks:[`Your ${t} is being judged before you enter the room.`,`A weak ${t} can hide strong experience.`,`Buyers do not read your whole profile. They scan for proof.`],what:`A strong ${t} answers three questions fast: who you help, what outcome you create, and why your experience is credible. Your headline, banner, About section and featured work should tell one consistent story instead of repeating job titles.`,why:`Decision-makers use profiles to reduce risk. Clear positioning makes referrals easier, improves search relevance, and gives prospects a reason to start a conversation rather than compare you only on price.`,steps:["Rewrite the headline around audience + outcome + proof","Use the About section for problems solved, not a CV summary","Feature one sample, article or result that supports the claim","End with one simple next step"],mistake:"The common mistake is listing responsibilities while hiding the commercial value of the work.",cta:[`When did you last review your ${t} through a buyer's eyes?`,`Which part of your profile creates the most trust?`],tags:["#LinkedIn","#PersonalBranding","#ExecutivePresence","#Founders","#B2B"]},
 leadership:{hooks:[`${t} is not proven by title. It is proven by decisions.`,`The hardest part of ${t} is clarity under pressure.`,`Teams do not need more noise. They need direction.`],what:`Effective ${t} means setting priorities people can repeat, making trade-offs visible, and following through when conditions change. Authority grows when communication, decisions and accountability point in the same direction.`,why:`Clear leadership reduces duplicated work, speeds decisions and builds confidence with customers, partners and investors. Publicly sharing your thinking also helps the right people understand how you operate before they meet you.`,steps:["Name the one priority for this quarter","Explain the trade-off behind a recent decision","Give owners, deadlines and a visible progress rhythm","Share one lesson without blaming the team"],mistake:"The mistake is announcing ambition without showing the operating discipline behind it.",cta:[`What decision best shows your approach to ${t}?`,`Where does your team need clearer direction this week?`],tags:["#Leadership","#CEO","#Management","#Founders","#ExecutivePresence"]},
 ai:{hooks:[`${t} will not replace judgement. It will expose weak systems.`,`The advantage in ${t} is workflow, not hype.`,`Most teams buy tools before fixing the process.`],what:`Useful ${t} starts with a repeated task, clean inputs, a human approval step and a measurable output. For executives, the best early uses are research summaries, first drafts, meeting follow-up and turning expertise into consistent content.`,why:`Done well, it saves senior time, improves consistency and lets a small team publish and respond faster. Done badly, it creates generic content, privacy risk and decisions nobody can explain.`,steps:["Pick one repetitive workflow with a clear owner","Give the tool approved source material and examples","Keep human review before anything is published","Measure time saved and quality, not tool usage"],mistake:"The mistake is automating volume before defining voice, facts and approval rules.",cta:[`Which workflow would you improve first with ${t}?`,`Where should human judgement always stay in control?`],tags:["#AI","#Automation","#Founders","#Productivity","#Leadership"]},
 growth:{hooks:[`${t} grows when trust arrives before the sales call.`,`More outreach cannot fix unclear positioning.`,`Your pipeline problem may be a visibility problem.`],what:`Strong ${t} connects a specific audience, a painful problem and visible proof. Content, profile credibility and direct outreach should repeat the same promise so prospects recognise the value quickly.`,why:`Buyers research before replying. Consistent expertise shortens the trust-building stage, improves referral quality and makes follow-up feel relevant instead of random.`,steps:["Define the buyer and the expensive problem","Publish one useful point of view each week","Show a sample process or before-and-after","Use outreach that references a real observation"],mistake:"The mistake is chasing volume while every message sounds interchangeable.",cta:[`What is blocking ${t} in your market right now?`,`Which proof would make a buyer reply faster?`],tags:["#B2B","#Sales","#Marketing","#Founders","#Growth"]},
 people:{hooks:[`${t} is built in everyday decisions, not posters.`,`Strong teams copy what leaders reward.`,`Culture becomes visible when pressure arrives.`],what:`Healthy ${t} needs clear roles, fair feedback, visible priorities and leaders who explain decisions. People perform better when they know what success looks like and can raise problems early.`,why:`It improves retention, hiring quality and execution speed. It also strengthens employer reputation because employees and candidates can see how the organisation actually works.`,steps:["Clarify ownership for every major outcome","Give feedback close to the event","Recognise useful behaviour publicly","Review workload before adding new priorities"],mistake:"The mistake is asking for ownership while keeping every decision at the top.",cta:[`What behaviour do you want more of in your team?`,`Where does unclear ownership slow your people down?`],tags:["#Team","#Culture","#Leadership","#Hiring","#Management"]},
 business:{hooks:[`The real question behind ${t} is: what decision changes?`,`${t} becomes valuable when it is visible and specific.`,`Experience only compounds when people can understand it.`],what:`A useful view on ${t} should explain the problem, who it affects, what is changing and what action follows. Specific examples and trade-offs make the insight credible; generic advice is easy to ignore.`,why:`Clear thinking builds trust with buyers, partners and talent. It also turns private experience into a public asset that can create conversations long after the post is published.`,steps:["Start with one real problem or decision","Explain what changed and why it matters","Share the principle behind your approach","Finish with a practical next step"],mistake:"The mistake is publishing conclusions without the reasoning that makes them believable.",cta:[`What is your experience with ${t}?`,`Which part of ${t} do leaders underestimate most?`],tags:["#Business","#Leadership","#Founders","#Strategy","#PersonalBranding"]}
 };
 const d=data[cat];
 return{hook:d.hooks[hash%d.hooks.length],body:`What it means\n${d.what}\n\nWhy it matters\n${d.why}\n\nPractical steps\n${d.steps.map((x,i)=>`${i+1}. ${x}`).join("\n")}\n\nWatch out\n${d.mistake}`,cta:d.cta[hash%d.cta.length],hashtags:d.tags};
}
