export type LinkedInPostPreview = {
  hook: string;
  body: string;
  cta: string;
  hashtags: string[];
};

export type GeneratePostRequest = {
  topic: string;
};

export type GeneratePostResponse = {
  post: LinkedInPostPreview;
  sources?: Array<{ title: string; url: string }>;
};

export type GeneratePostError = {
  error: string;
};
