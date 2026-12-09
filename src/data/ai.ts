// Content for /ai/. Only facts Valeo confirmed or that are visible in this repo.
export const aiIntro = {
  title: 'AI',
  subtitle: 'I design with AI every day, and I build real things with it. Here is how, and what came out of it.',
};

export const aiPrinciples = [
  {
    title: 'Direction is mine, speed is shared',
    text: 'I decide what to build and how it should feel. AI writes the code and does the legwork, so an idea becomes something I can click in hours instead of weeks.',
  },
  {
    title: 'Options side by side',
    text: 'I ask for several variants of a screen, put them behind a switcher, and pick with my eyes, not from a description. The About page of this site went through ten concepts this way.',
  },
  {
    title: 'Polish over novelty',
    text: 'The first result is never the end. I keep the structure that works and iterate on typography, motion and details until it feels finished.',
  },
  {
    title: 'Design to production',
    text: 'I move from a Figma frame to a live, deployed page myself: each Figma block became one component in the codebase.',
  },
];

export interface AiProject {
  tag: string;
  title: string;
  status: string;
  text: string;
  points: string[];
  href?: string;
  linkLabel?: string;
  accent: string;
  accent2: string;
}

export const aiProjects: AiProject[] = [
  {
    tag: 'Built with Claude Code',
    title: 'This portfolio',
    status: 'Live',
    text: 'I moved my site from WordPress to Astro without a developer. I designed it in Figma, then worked with Claude Code to turn it into a fast static site.',
    points: [
      'Homepage built from Figma, one component per block',
      'All 17 case studies ported from WordPress, with their sliders and videos',
      'WebGL starfield background, 3D tilt cards and a constellation Contact button',
      'Deployed on Cloudflare with automatic builds from GitHub',
    ],
    href: 'https://github.com/ValeoMooha/ValeoDesignPortfolio',
    linkLabel: 'View code on GitHub',
    accent: '#7a6bff',
    accent2: '#e467e4',
  },
  {
    tag: 'Product concept',
    title: 'AI camera app',
    status: 'In planning',
    text: 'A mobile camera app with two modes, designed around one question: what do people actually want from AI photos, and how long are they willing to wait?',
    points: [
      'Fun & Life mode: free camera, a fast real-time model, your own prompts and saved presets. Speed is the whole point.',
      'Pro mode: studio-grade product photography, focus stacking, a stronger model to keep labels and small details intact, background cut-out, creative scenes',
      'Plan to train custom models for deblur, detail and text preservation, and later for product photography',
      'Architecture, native vs React Native, costs of a free user and a launch checklist worked out with Claude',
    ],
    accent: '#ff8a5c',
    accent2: '#ffd1a6',
  },
];
