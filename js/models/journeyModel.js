// ===== Journey Model =====
// Each stop on the "My journey so far" timeline (newest first).

const journey = [
 {when:"2026 to now", title:"Head of Publicity", org:"SEED, School of Computing Interest Group", k:"Leadership", pts:["Jointly lead the Publicity team: content schedule, task allocation, and reviewing posters, captions and EDMs","Event IC for \"How to Figma\", a workshop teaching computing students to design interfaces"]},
 {when:"Jul 2026 to now", title:"Ranger Buddy", org:"Mandai Wildlife Group · Part time", k:"Work", pts:["Sold activity booklets to young visitors and handled payments","Answered guest questions and gave directions around the park"]},
 {when:"Mar to May 2026", title:"Attraction Crew", org:"Gardens by the Bay · Part time", k:"Work", pts:["Helped visitors with enquiries, ticketing and entry checks","Managed crowd flow during peak periods and events"]},
 {when:"2025 to 2026", title:"Junior EXCO, Publicity", org:"SEED, School of Computing Interest Group", k:"Leadership", pts:["Designed event posters in Canva","Mentored juniors in Fundamentals of Computing and helped run events"]},
 {when:"2025 to now", title:"Member", org:"Welfare Service Club", k:"Volunteering", pts:["Taught English to primary school students every Saturday at Lakeside Family Services"]},
 {when:"Apr 2025 to now", title:"Diploma in Information Technology", org:"Singapore Polytechnic · UI/UX specialisation", k:"Study", pts:["Year 2, graduating 2028"]},
 {when:"Jan to Apr 2025", title:"Warehouse Assistant", org:"Shopee · Part time", k:"Work", pts:["Sorted, packed and organised parcels to meet daily targets"]}
];

export function getAllJourneyItems() {
  return journey;
}
