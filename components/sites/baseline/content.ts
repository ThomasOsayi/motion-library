export const U = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72&sat=-100`;
export const UC = (id: string, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=72`;

export const HERO = "1771617724150-d77e8e426190";

export const CREDS = ["Eight years coaching", "Degree in strength and mental prep", "Former regional league player", "English · Spanish · French"];

export const PROGRAMS = [
  { n: "01", name: "Essential", color: "#12120f", line: "Find your footing, with a method.", d: "Full physical coaching: an opening assessment, training built for you and regular check-ins. Simple, measurable habits so the change lasts, at your pace.", when: "All year", img: "1758875569399-99a7d80ace43" },
  { n: "02", name: "Transform", color: "#b9b9b4", line: "Body and mind, together.", d: "Training, mental preparation, breathing and stress work with closer follow-up. The most complete plan for a deep change that holds.", when: "All year", img: "1738523686578-f18348c8292b" },
  { n: "03", name: "Mind", color: "#1f6b58", line: "Train the head like you train the body.", d: "Mental preparation on its own, in person or by video. Breathing, focus and routine: the tools athletes use, applied to your week.", when: "All year", img: "1616279969856-759f316a5ac1" },
  { n: "04", name: "Summer", color: "#c06a3d", line: "Train outside, all summer.", d: "The summer format, outdoors on the coast: short packs, beach sessions, sunrise workouts and a family week. Keep the rhythm, facing the sea.", when: "May to September", img: "1540539234-c14a20fb7c7b" },
];

export const QUIZ = [
  { q: "What brings you here?", opts: [["Transformation", "Get back in shape, lose fat or restart an activity for good."], ["Performance and balance", "Prepare a goal or find a better body and mind balance."], ["Not sure yet", "Thirty minutes, no commitment."]] },
  { q: "How often can you train?", opts: [["Once a week", "A steady habit to start."], ["Twice or more", "Room to build properly."], ["Only in summer", "Outdoors, on the beach."]] },
];

export const STEPS = [
  { t: "Check-in", d: "We start from you: goals, sports history, mobility, lifestyle and recovery. Thirty free minutes to see where you stand.", img: "1758875569256-f37c438cac65" },
  { t: "Plan", d: "A program written for you, with clear markers to track. Nothing copied and pasted, nothing you cannot keep up.", img: "1648542036561-e1d66a5ae2b1" },
  { t: "Adjust", d: "We watch and adapt: sessions change with your progress, your recovery and how you feel that week.", img: "1540474861915-87c6b849f6d0" },
  { t: "Own it", d: "The goal is that you no longer need us. You leave with habits that keep working on their own.", img: "1553593155-9e0dc045405c" },
];

export const REVIEWS = [
  { q: "Easy to talk to and never judges. I came back to sport after years away and actually kept going.", by: "Sample client A" },
  { q: "The plan fit my shifts. Small steps, measured every week, and for once I stuck with it.", by: "Sample client B" },
  { q: "The breathing work changed how I handle race days. Calm head, better legs.", by: "Sample client C" },
];

export const PRICES = [
  { n: "01", t: "I commit for the long run", s: "6 to 12 months, in the gym", p: "58", d: "The lowest rate: the longer the commitment, the lower the price per session." },
  { n: "02", t: "I try it out", s: "Per session or in packs of ten", p: "72", d: "No long commitment, to begin or come back when it suits you." },
  { n: "03", t: "Summer, outdoors", s: "May to September, beach and outdoors", p: "95", d: "Outdoor sessions and beach training: a short seasonal format facing the sea." },
];

export const POSTS = [
  { k: "Restart", t: "Coaching in the gym: how a session runs", img: "1616279969722-d81a5a3944ef" },
  { k: "Running", t: "Running on sand: the right habits", img: "1728342390671-a3f3a0fc9ccc" },
  { k: "Restart", t: "Getting back to sport after a long break", img: "1540474565760-95c80cfdc021" },
];

export const FAQ = [
  ["Where does the coaching happen?", "In a partner gym, outdoors along the coast, or at home. Mind sessions also run by video."],
  ["Is the 30-minute check-in really free?", "Yes. It is a conversation about your goals and starting point, with no obligation afterwards."],
  ["How is this different from a regular gym coach?", "The plan covers training, recovery and the mental side, and it is adjusted every week from what we measure."],
  ["How many sessions a week should I plan?", "Most people start with one or two. We set it together during the check-in."],
];
