import type { OpenRouterModelKey } from "@/lib/ai/models";
import { completeWithProviderChain } from "@/lib/ai/complete";
import { generateDemoPost } from "@/lib/linkedin-demo-generator";
import {
  parseBioOptimizerResult,
  parseCarouselGeneratorResult,
  parseContentRewriterResult,
  parseHookGeneratorResult,
  parseLinkedInPostFromContent,
  parseToolJson,
} from "@/lib/ai/parse-tool-output";
import {
  BIO_OPTIMIZER_PROMPT,
  CAROUSEL_GENERATOR_PROMPT,
  CONTENT_REWRITER_PROMPT,
  HOOK_GENERATOR_PROMPT,
  LINKEDIN_POST_TOOL_PROMPT,
} from "@/lib/ai/tools/prompts";
import type {
  AiToolId,
  AiToolOutputMap,
  BioOptimizerResult,
  CarouselGeneratorResult,
  ContentRewriterResult,
  HookGeneratorResult,
  PostTone,
  RewriterTone,
} from "@/types/ai-tools";
import type { LinkedInPostPreview } from "@/types/linkedin-post";

export type ToolGenerationResult<T extends AiToolId> = {
  output: AiToolOutputMap[T];
  model: string;
  tokensUsed: number | null;
};

async function runToolCompletion<T extends AiToolId>(options: {
  modelKey: OpenRouterModelKey;
  systemPrompt: string;
  userPrompt: string;
  parse: (content: string) => AiToolOutputMap[T] | null;
  fallback: () => AiToolOutputMap[T];
  forceTemplate?: boolean;
  maxTokens?: number;
}): Promise<ToolGenerationResult<T>> {
  if (!options.forceTemplate) {
    try {
      const { content, model, tokensUsed } = await completeWithProviderChain({
        modelKey: options.modelKey,
        systemPrompt: options.systemPrompt,
        userPrompt: options.userPrompt,
        maxTokens: options.maxTokens ?? 1536,
      });
      const output = options.parse(content);
      if (output) return { output, model, tokensUsed };
    } catch {}
  }
  return { output: options.fallback(), model: "template-fallback", tokensUsed: null };
}

export async function generateLinkedInPostTool(options: {
  topic: string;
  audience: string;
  tone: PostTone;
  modelKey: OpenRouterModelKey;
  forceTemplate?: boolean;
}): Promise<ToolGenerationResult<"linkedin_post">> {
  return runToolCompletion({
    modelKey: options.modelKey,
    systemPrompt: LINKEDIN_POST_TOOL_PROMPT,
    userPrompt: `Topic: ${options.topic}
Audience: ${options.audience}
Tone: ${options.tone}

Generate a complete LinkedIn post.`,
    parse: parseLinkedInPostFromContent,
    forceTemplate: options.forceTemplate,
    fallback: () => { const base = generateDemoPost(options.topic); return { ...base, body: `For ${options.audience} · ${options.tone} tone\n\n${base.body}` }; },
  });
}

export async function generateHookGeneratorTool(options: {
  topic: string;
  audience: string;
  modelKey: OpenRouterModelKey;
  forceTemplate?: boolean;
}): Promise<ToolGenerationResult<"hook_generator">> {
  return runToolCompletion({
    modelKey: options.modelKey,
    systemPrompt: HOOK_GENERATOR_PROMPT,
    userPrompt: `Topic: ${options.topic}
Audience: ${options.audience}

Generate four engagement-optimized hooks.`,
    parse: (content) => parseToolJson(content, parseHookGeneratorResult),
    forceTemplate: options.forceTemplate,
    fallback: () => { const base = generateDemoPost(options.topic); const lines = base.body.split("\n").filter(Boolean); return {
      curiosity: base.hook,
      authority: `What ${options.audience} should know about ${options.topic}: ${lines[1] ?? base.hook}`,
      contrarian: `Stop treating ${options.topic} as generic advice. ${lines[3] ?? ""}`.trim(),
      story: `A practical lesson on ${options.topic}: ${lines[lines.length - 1] ?? base.cta}`,
    }; },
    maxTokens: 1024,
  });
}

export async function generateBioOptimizerTool(options: {
  role: string;
  industry: string;
  goals: string;
  modelKey: OpenRouterModelKey;
  forceTemplate?: boolean;
}): Promise<ToolGenerationResult<"bio_optimizer">> {
  return runToolCompletion({
    modelKey: options.modelKey,
    systemPrompt: BIO_OPTIMIZER_PROMPT,
    userPrompt: `Role: ${options.role}
Industry: ${options.industry}
Goals: ${options.goals}

Generate premium LinkedIn bio positioning.`,
    parse: (content) => parseToolJson(content, parseBioOptimizerResult),
    forceTemplate: options.forceTemplate,
    fallback: () => ({
      headlineOptions: [`${options.role} | ${options.industry}`, `${options.role} helping ${options.industry} leaders grow with clarity`, `${options.role} | ${options.goals}`],
      aboutSection: `I work as a ${options.role} in ${options.industry}. My focus is ${options.goals}.\n\n${generateDemoPost(`${options.role} in ${options.industry}: ${options.goals}`).body}`,
      positioningStatement: `${options.role} for ${options.industry} leaders who value clarity, trust, and measurable progress.`,
      proofBullets: [`Focused on ${options.goals}`, `Experience across ${options.industry}`, "Clear, decision-ready communication"],
      keywords: [options.role, options.industry, "Leadership", "Strategy", "Personal Branding"],
    }),
    maxTokens: 1536,
  });
}

export async function generateContentRewriterTool(options: {
  text: string;
  tone: RewriterTone;
  modelKey: OpenRouterModelKey;
  forceTemplate?: boolean;
}): Promise<ToolGenerationResult<"content_rewriter">> {
  return runToolCompletion({
    modelKey: options.modelKey,
    systemPrompt: CONTENT_REWRITER_PROMPT,
    userPrompt: `Tone: ${options.tone}

Original text:
${options.text}

Rewrite for executive authority.`,
    parse: (content) => parseToolJson(content, (raw) => parseContentRewriterResult(raw, options.tone)),
    forceTemplate: options.forceTemplate,
    fallback: () => { const clean = options.text.trim().replace(/\s+/g, " "); const sentences = clean.split(/(?<=[.!?])\s+/).filter(Boolean); const lead = sentences[0] ?? clean; const rest = sentences.slice(1).join(" "); return { rewritten: `${lead}\n\n${rest || generateDemoPost(clean.slice(0, 120)).body}\n\nWhat is your view?`, tone: options.tone }; },
    maxTokens: 1536,
  });
}

export async function generateCarouselTool(options: {
  topic: string;
  modelKey: OpenRouterModelKey;
  forceTemplate?: boolean;
}): Promise<ToolGenerationResult<"carousel">> {
  return runToolCompletion({
    modelKey: options.modelKey,
    systemPrompt: CAROUSEL_GENERATOR_PROMPT,
    userPrompt: `Main topic: ${options.topic}

Generate a complete 9-slide carousel plan.`,
    parse: (content) => parseToolJson(content, parseCarouselGeneratorResult),
    forceTemplate: options.forceTemplate,
    fallback: () => ({ slides: [
      ["The problem",`Why ${options.topic} matters now`],["The mistake","What most leaders overlook"],["The shift","A clearer way to think about it"],["Step 1","Start with the outcome"],["Step 2","Make the process visible"],["Step 3","Build proof consistently"],["Example","What good looks like in practice"],["Takeaway","The decision to make today"],["Next step","Save this and share your view"],
    ].map(([title,body],i)=>({slideNumber:i+1,title,body,visualPrompt:`Premium executive carousel slide about ${options.topic}: ${title}`})) }),
    maxTokens: 2048,
  });
}

export function serializeToolOutput(output: AiToolOutputMap[AiToolId]): string {
  return JSON.stringify(output);
}

export function buildPromptSummary(
  tool: AiToolId,
  fields: Record<string, string>,
): string {
  switch (tool) {
    case "linkedin_post":
      return [fields.topic, fields.audience, fields.tone].filter(Boolean).join(" · ");
    case "hook_generator":
      return [fields.topic, fields.audience].filter(Boolean).join(" · ");
    case "bio_optimizer":
      return [fields.role, fields.industry, fields.goals].filter(Boolean).join(" · ");
    case "content_rewriter":
      return fields.text?.slice(0, 120) ?? "";
    case "carousel":
      return fields.topic ?? "";
    default:
      return "";
  }
}

export type { LinkedInPostPreview, HookGeneratorResult, BioOptimizerResult, ContentRewriterResult, CarouselGeneratorResult };
