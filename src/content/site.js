// Set this to a YouTube ID when the sales video is ready.
export const VSL_ID = "";

// Market numbers, each with the study it comes from.
export const SOURCES = {
  piper: ["Pied Piper, 2026", "https://www.floridarealtors.org/news-media/news-articles/2026/10/real-estate-inquiries-often-fail-reach-agents"],
  delprete: ["Mike DelPrete, 2024", "https://inman.com/2024-07-30/delprete-secret-shopper-sting-reveals-agents-lose-hosts-of-leads"],
  wav: ["WAV Group, 2014", "https://www.wavgroup.com/wp-content/uploads/2014/01/AgentResponsivenessStudy2013Final.pdf"],
  hbr: ["Harvard Business Review, 2011", "https://hbr.org/2011/03/the-short-life-of-online-sales-leads"],
};
export const MARKET = [
  { n: "73%", t: "of calls to real estate offices got no follow-up within 24 hours", s: "piper" },
  { n: "68%", t: "of website inquiries got no response within 24 hours", s: "piper" },
  { n: "47%", t: "of online inquiries to brokerages never got an answer", s: "delprete" },
  { n: "1.5", t: "call-back attempts is all the average lead gets", s: "wav" },
  { n: "~7x", t: "as likely to qualify a lead if you call within the hour", s: "hbr" },
];

// Company figures from Saif's 4.2 brief. Before launch, each one needs a record
// behind it: $1.3M+ and 110+ have none on file yet.
export const STATS = [
  { n: 7, post: "+", t: "years of industry experience" },
  { n: 16, post: "+", t: "companies served" },
  { n: 1.3, pre: "$", post: "M+", t: "client-side revenue" },
  { n: 110, post: "+", t: "deals supported to close" },
];

export const CLIENTS = ["Executive Pro Home Buyers", "Taylor Made Property Solutions", "Executive Home Group", "Vista Property Solutions"];

// `top` and `face` say how far down the frame the person is, in percent, so the
// crop shows them and leaves out the captions burned into the video.
export const VIDEOS = [
  { name: "Ryan Byrd", role: "Executive Pro Home Buyers", id: "RoUD_lPQTaY", top: 4, short: "Much easier now.", quote: ["Before Pro Agent VA, we were definitely in a bottleneck with our wholesaling company. ", "Much easier now.", ""] },
  { name: "Norman Taylor", role: "Co-owner, sellmymdhousefast.com", id: "Tb2PbMV-I18", top: 2, short: "Communication is top-notch.", quote: ["The best part of this was they were able to do that ", "without me being there.", " Communication is top-notch."] },
  { name: "Rebecca Garcia", role: "Realtor, Coldwell Banker", id: "CwO6wLiohFU", top: 26, short: "We're getting a steady flow of leads directly into our CRM…", quote: ["We're getting ", "a steady flow of leads", " directly into our CRM, and many of those leads have turned into real opportunities and deals."] },
];
export const NOTES = [
  { name: "Joseph Tipa", role: "U.S. real estate wholesaler", quote: ["I started out as a total newbie in this industry — back then it was just me and Saif. Now we're ", "a team of six, closing deals every month.", ""] },
  { name: "Simon Davey", role: "Vista Property Solutions", quote: ["They took over my systems and automated everything, which ", "freed up my time to close more deals.", ""] },
];

export const PLATE = [
  "Answering seller calls", "Following up with old leads", "Cold calling", "Underwriting and comps", "Finding buyers",
  "Contracts and closings", "Ads and SEO", "CRM cleanup", "Custom software", "Bookkeeping",
];
export const TEAM = [
  { name: "Hassan Qureshi", role: "Operations and quality" },
  { name: "Harris Ullah Khan", role: "Web and AI search" },
  { name: "Wajeeh Ul Hassan", role: "Performance marketing" },
  { name: "Faryal Arif", role: "Operations and accounts" },
];
export const SECURITY = [
  "Everyone signs a confidentiality agreement",
  "Only your team gets access to your account",
  "Access is removed when the work ends",
  "Your CRM and lead data always belong to you",
];
