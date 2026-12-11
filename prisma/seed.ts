import "dotenv/config";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const email = process.env.SEED_ADMIN_EMAIL?.toLowerCase();
  const password = process.env.SEED_ADMIN_PASSWORD;
  if (!email || !password) throw new Error("Set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env");

  const admin = await prisma.user.upsert({
    where: { email },
    update: {},
    create: {
      name: "Site Admin",
      email,
      passwordHash: await bcrypt.hash(password, 12),
      role: "ADMIN",
      emailVerifiedAt: new Date(),
    },
  });

  const settings = {
    org_name: "Painted Dog Conservation",
    mission: "Saving the painted dog is our mission.",
    email: "info@painteddog.org",
    phone: "+263 772 162 852",
    address: "PO Box 72, Dete, Zimbabwe",
    registration: "PVO 13/2005",
    legal_protection:
      "Protected in Zimbabwe under SI 2020-071 Parks and Wild Life (Specially Protected Animals) Regulations, 2020, and SI 56 and 57 of 2012 of the Parks and Wildlife Act.",
  };
  for (const [key, value] of Object.entries(settings))
    await prisma.siteSetting.upsert({ where: { key }, update: { value }, create: { key, value } });

  const stats = [
    { key: "dogs_africa", label: "Painted Dogs Left in Africa", value: "<7,000", sortOrder: 1 },
    { key: "dogs_zimbabwe", label: "Painted Dogs in Zimbabwe", value: "~700", sortOrder: 2 },
    { key: "apu_members", label: "Anti-Poaching Unit Members", value: "32", sortOrder: 3 },
  ];
  for (const s of stats)
    await prisma.siteStat.upsert({ where: { key: s.key }, update: s, create: s });

  if ((await prisma.fact.count()) === 0)
    await prisma.fact.createMany({
      data: [
        { text: "Painted dogs live in matriarchal societies, with packs of up to 30 members all answering to an alpha female.", sortOrder: 1 },
        { text: "Painted dogs, also known as African wild or hunting dogs, are found in the wild only in Africa.", sortOrder: 2 },
        { text: "Fewer than 7,000 painted dogs are left across the entire continent.", sortOrder: 3 },
      ],
    });

  const programmes = [
    { slug: "anti-poaching-unit", title: "Anti-Poaching Unit", summary: "Our scouts patrol the Hwange area and remove snares. The unit has grown from 24 to 32 members.", sortOrder: 1 },
    { slug: "education-bush-camp", title: "Education & Children's Bush Camp", summary: "Learners from local schools learn about conservation at the Wilton Nsimango Children's Bush Camp, including its computer lab.", sortOrder: 2 },
    { slug: "research-monitoring", title: "Research & Monitoring", summary: "Teams track packs such as the Umkhonto pack as they face traffic, snares and human-wildlife conflict.", sortOrder: 3 },
    { slug: "community-outreach", title: "Community Outreach", summary: "Working with communities in Dete, Hwange and beyond who live alongside painted dogs every day.", sortOrder: 4 },
  ];
  for (const p of programmes)
    await prisma.programme.upsert({ where: { slug: p.slug }, update: p, create: p });

  const projects = [
    { slug: "apu-passing-out-parade", title: "New scouts join the Anti-Poaching Unit", summary: "Eight new scouts passed out in Gwayi and formed the new HH Team.", location: "Gwayi", sortOrder: 1 },
    { slug: "tree-planting-lupote", title: "National Tree Planting Day", summary: "Planting trees with learners at Lupote Secondary School.", location: "Lupote", sortOrder: 2 },
    { slug: "national-clean-up", title: "National Clean-Up Campaign", summary: "A clean-up with the Airports Company of Zimbabwe.", location: "Hwange", sortOrder: 3 },
    { slug: "road-awareness-cross-mabale", title: "Slow Down for Wildlife", summary: "A road awareness campaign reminding motorists to watch for wildlife on detour routes.", location: "Cross Mabale", sortOrder: 4 },
    { slug: "wildlife-quiz-champions", title: "Young Conservation Champions", summary: "Learners from Dopota and Main Camp Primary Schools excelled in the Wildlife and Environment Zimbabwe Quiz; Dopota became regional champions.", location: "Hwange", sortOrder: 5 },
  ];
  for (const p of projects)
    await prisma.project.upsert({ where: { slug: p.slug }, update: p, create: p });

  await prisma.campaign.upsert({
    where: { slug: "protecting-those-who-protect" },
    update: {},
    create: {
      slug: "protecting-those-who-protect",
      title: "Protecting Those Who Protect",
      summary: "Raising funds for basic accommodation for 12 Anti-Poaching Unit staff members who need a safe place to live and rest beyond duty.",
      goalCents: 7_500_000,
      stretchGoalCents: 15_000_000,
    },
  });

  const plans = [
    { slug: "supporter", name: "Supporter", description: "Everyday support for painted dogs.", priceCents: 500, features: ["Quarterly newsletter", "Member updates"], sortOrder: 1 },
    { slug: "guardian", name: "Guardian", description: "Help fund field work year-round.", priceCents: 1500, features: ["Everything in Supporter", "Annual impact report"], isFeatured: true, sortOrder: 2 },
    { slug: "champion", name: "Champion", description: "Lead the way for the pack.", priceCents: 4000, features: ["Everything in Guardian", "Private pack updates"], sortOrder: 3 },
  ];
  for (const p of plans)
    await prisma.supportPlan.upsert({ where: { slug: p.slug }, update: p, create: p });

  const posts = [
    { slug: "apu-grows-to-32", title: "Our Anti-Poaching Unit grows from 24 to 32 members", excerpt: "The strength of conservation lies in the people who carry it out.", body: "Our Anti-Poaching Unit has grown from 24 to 32 members, strengthening our commitment to protecting wildlife across the Hwange area." },
    { slug: "protecting-those-who-protect", title: "Protecting Those Who Protect", excerpt: "Help us build accommodation for 12 Anti-Poaching Unit staff.", body: "Our immediate goal is to raise US$75,000 towards basic accommodation for 12 Anti-Poaching Unit staff members." },
    { slug: "young-conservation-champions", title: "Celebrating Young Conservation Champions", excerpt: "Dopota and Main Camp Primary Schools shine in the Wildlife and Environment Zimbabwe Quiz.", body: "Dopota emerged regional champions in the Wildlife and Environment Zimbabwe Quiz Competitions." },
  ];
  for (const p of posts)
    await prisma.post.upsert({
      where: { slug: p.slug },
      update: {},
      create: { ...p, status: "PUBLISHED", publishedAt: new Date(), authorId: admin.id },
    });

  console.log("Seed complete. Admin:", admin.email);
}

main().catch((e) => { console.error(e); process.exit(1); }).finally(() => prisma.$disconnect());