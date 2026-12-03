'use strict'
// Seed initial blog posts via Prisma directly (no Keystone server needed).
// Runs during deploy before `keystone start`. Creates posts only when the
// table is empty so it is safe to re-run on every deploy.

const { PrismaClient } = require('@prisma/client')

const prisma = new PrismaClient()

const doc = (...nodes) => nodes

const p = (text) => ({ type: 'paragraph', children: [{ text }] })
const h2 = (text) => ({ type: 'heading', level: 2, children: [{ text }] })
const h3 = (text) => ({ type: 'heading', level: 3, children: [{ text }] })
const quote = (text) => ({ type: 'blockquote', children: [{ type: 'paragraph', children: [{ text }] }] })
const hr = () => ({ type: 'divider', children: [{ text: '' }] })

const posts = [
  {
    title: 'Responsible AI Without the',
    titleAccent: 'Policy Theatre',
    slug: 'responsible-ai-without-policy-theatre',
    category: 'AI',
    issue: 'Issue 01',
    excerpt:
      'Most AI ethics frameworks read like compliance documents dressed up in startup language — long on principles, short on accountability. Here\'s how to build governance that actually runs.',
    author: 'NyxGen IT — Editorial',
    readTime: '8 min read',
    status: 'published',
    content: doc(
      p('Most AI governance frameworks read like compliance documents dressed up in startup language. Long on principles, short on accountability. If your organisation has published an "AI Ethics Charter" and then promptly filed it where nobody looks, this piece is for you.'),
      h2('The Policy Theatre Problem'),
      p('AI ethics as currently practised in many organisations is performative. Boards approve high-sounding principles. Legal signs off a responsible-use policy. A small team gets labelled "AI Safety" and the rest of the business treats that as permission to move fast and not worry about it.'),
      p('The result is a gap between the values stated in the framework and the decisions made by the engineers, product managers, and client teams building with AI every day.'),
      quote('A policy no one reads is not governance. It is liability protection.'),
      h2('What Responsible AI Actually Requires'),
      h3('1. Decision rights, not just principles'),
      p('Principles like "be fair" or "be transparent" are unactionable without decision rights attached. Who can approve an AI model going into production? Who can pause a deployed system when something goes wrong? If those questions don\'t have named answers, your governance is decorative.'),
      h3('2. Pre-deployment review with teeth'),
      p('Every AI system that touches a customer, an employee, or a regulated process should go through a structured review before it ships. That review should ask: what happens when this is wrong? How do we detect it? How do we fix it?'),
      h3('3. Ongoing monitoring, not one-time sign-off'),
      p('Models drift. Data distributions change. The AI system you deployed in Q1 may behave quite differently by Q3 because the world changed, not because you changed anything. Responsible AI requires monitoring cadence, not just launch approval.'),
      h2('A Practical Starting Point'),
      p('If you are building or deploying AI systems and want governance that works rather than governance that looks good, start with three questions:'),
      p('First — can every person involved in building or deploying this AI system name the specific harms it could cause? Not abstract harms. Specific ones.'),
      p('Second — does someone have a defined responsibility to watch for those harms in production? Not a committee. A person.'),
      p('Third — if that person found evidence of harm tomorrow, what would they do and who would they tell? Is that path documented and tested?'),
      hr(),
      p('If the answers are clear, your governance is real. If they are vague, you have policy theatre — and the difference matters not just ethically, but commercially, as regulatory scrutiny of AI increases across every major market.'),
    ),
  },
  {
    title: 'Why Your CRM Is',
    titleAccent: 'Failing You',
    slug: 'why-your-crm-is-failing-you',
    category: 'CRM',
    issue: 'Issue 02',
    excerpt:
      'A CRM that nobody logs into, full of stale contacts and missed follow-ups, is worse than a spreadsheet. The problem is almost never the software.',
    author: 'NyxGen IT — Editorial',
    readTime: '6 min read',
    status: 'published',
    content: doc(
      p('Most CRM failures are not technology failures. The platform works. The integrations run. Deals still fall through the cracks because the system was configured for the person who bought it, not for the team that has to use it every day.'),
      h2('The Real Reason Sales Teams Avoid Their CRM'),
      p('Ask a sales rep why they don\'t update the CRM and you will hear one of three things: it takes too long, it doesn\'t reflect how we actually sell, or management uses it to monitor us rather than help us. All three are configuration problems, not product problems.'),
      p('When a CRM creates friction instead of removing it — when logging a call takes longer than making one — reps make a rational decision and stop logging. The data goes stale. The pipeline becomes fiction. Leadership loses visibility and responds by adding more mandatory fields, which adds more friction, which makes things worse.'),
      quote('A CRM full of bad data gives you false confidence. You would be better served by knowing you don\'t know.'),
      h2('What Good CRM Implementation Looks Like'),
      h3('Map the actual sales motion first'),
      p('Before touching the platform, document how your team actually sells. Not how the playbook says they sell. How they actually do it. That motion — the real one — is what the CRM should reflect. Every stage, every required field, every automation should serve that motion or it should not exist.'),
      h3('Remove every field that isn\'t used for a decision'),
      p('Most CRMs accumulate fields over time. Someone wanted to track something once. Nobody ever looked at it. That field is still there, still adding to the form length, still quietly discouraging adoption. Audit your fields. Delete the ones that never inform a decision.'),
      h3('Give reps something in return'),
      p('The CRM should do work for the rep, not just extract data from them. Automated follow-up sequences, deal health scores, contact enrichment — these are the features that turn a CRM from a reporting tool into a selling tool. If the reps get value, they will use it.'),
      h2('Choosing the Right Platform'),
      p('HubSpot, Salesforce, and Marketo each have genuine strengths and genuine weaknesses. The right choice depends on deal complexity, team size, integration requirements, and how much administration capacity you have internally.'),
      p('What matters more than platform choice is implementation quality. A well-configured HubSpot will outperform a poorly-configured Salesforce every time. Invest in the implementation as seriously as you invest in the licence.'),
    ),
  },
  {
    title: 'The Website Stack That',
    titleAccent: 'Actually Converts',
    slug: 'the-website-stack-that-actually-converts',
    category: 'Web & Software',
    issue: 'Issue 03',
    excerpt:
      'Performance, SEO, and conversion are downstream of architecture choices made on day one. Here\'s what the stack should look like for a service business in 2025.',
    author: 'NyxGen IT — Editorial',
    readTime: '7 min read',
    status: 'published',
    content: doc(
      p('Most service business websites are built to be launched, not to be grown. They go live, get a few tweaks in the first month, and then sit unchanged while the market moves around them. The architecture choices made at launch either enable that growth or prevent it.'),
      h2('What a Converting Website Actually Does'),
      p('Before we talk about stack, let\'s be precise about what "converts" means. A converting website turns relevant visitors into qualified enquiries. Not all visitors — relevant ones. Not all enquiries — qualified ones. The technical stack has to support both the acquisition of the right traffic and the conversion of that traffic into pipeline.'),
      p('That means performance (because slow sites don\'t rank and impatient visitors leave), clear information architecture (because confused visitors don\'t enquire), and trust signals that are specific enough to be credible.'),
      h2('The Stack We Recommend'),
      h3('React with server-side rendering'),
      p('A JavaScript-heavy SPA without SSR creates SEO problems that are difficult to fix after the fact. React with a framework that renders on the server gives you the interactivity your conversion flows need with the crawlability your acquisition depends on.'),
      h3('A content layer you can actually update'),
      p('If updating a service page requires a developer, the page will not be updated. A headless CMS that non-technical staff can use — with a clean, structured content model — is not a nice-to-have. It\'s the difference between a website that stays current and one that quietly becomes stale.'),
      h3('Analytics that connect to revenue'),
      p('Page views are not a business metric. Every analytics setup should trace a path from traffic source to form submission to closed deal. If you cannot answer "which channel generated the most qualified pipeline last quarter," your analytics are not done.'),
      h2('What Most Agencies Get Wrong'),
      p('Agencies are incentivised to build things that look good in a handoff presentation. Pages that look good in screenshots. Animations that impress stakeholders. Performance scores that are measured before the GTM tag, the live chat widget, and the cookie consent banner are installed.'),
      p('The right agency measures their success by what happens after handoff — by rankings, by form fills, by sales qualified leads. If that conversation doesn\'t happen during scoping, it probably won\'t happen at all.'),
      hr(),
      p('The stack is the foundation. It should be boring, fast, maintainable, and correct. The exciting part — the part that actually grows the business — comes from what you build on top of it.'),
    ),
  },
]

async function main() {
  const count = await prisma.blogPost.count()
  if (count > 0) {
    console.log(`Seed skipped — ${count} post(s) already exist.`)
    return
  }

  console.log('Seeding initial blog posts...')
  for (const post of posts) {
    await prisma.blogPost.create({
      data: {
        title: post.title,
        titleAccent: post.titleAccent ?? '',
        slug: post.slug,
        category: post.category,
        issue: post.issue,
        excerpt: post.excerpt,
        content: post.content,
        author: post.author,
        readTime: post.readTime,
        publishedOn: new Date(),
        status: post.status,
      },
    })
    console.log(`  ✓ "${post.title} ${post.titleAccent ?? ''}"`)
  }
  console.log('Seed complete.')
}

main()
  .catch((e) => { console.error('Seed failed:', e); process.exit(1) })
  .finally(() => prisma.$disconnect())
