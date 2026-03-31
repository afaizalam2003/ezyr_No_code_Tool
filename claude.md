<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Ezyr Interview Prep – Faiz Alam</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body {
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background: #0f1117;
      color: #e2e8f0;
      line-height: 1.7;
    }
    .header {
      background: linear-gradient(135deg, #1e293b 0%, #0f172a 100%);
      border-bottom: 2px solid #6366f1;
      padding: 40px 48px;
    }
    .header h1 { font-size: 2rem; font-weight: 800; color: #fff; }
    .header .meta { color: #94a3b8; margin-top: 8px; font-size: 0.95rem; }
    .header .badge {
      display: inline-block;
      background: #6366f1;
      color: #fff;
      padding: 4px 14px;
      border-radius: 20px;
      font-size: 0.8rem;
      font-weight: 700;
      margin-top: 12px;
      text-transform: uppercase;
      letter-spacing: 1px;
    }
    .container { max-width: 900px; margin: 0 auto; padding: 40px 48px; }
    .section {
      background: #1e293b;
      border: 1px solid #2d3748;
      border-radius: 12px;
      padding: 28px 32px;
      margin-bottom: 28px;
    }
    .section-title {
      font-size: 1.1rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 1.5px;
      margin-bottom: 20px;
      display: flex;
      align-items: center;
      gap: 10px;
    }
    .section-title .icon { font-size: 1.3rem; }
    .section-title.purple { color: #a78bfa; }
    .section-title.blue { color: #60a5fa; }
    .section-title.green { color: #34d399; }
    .section-title.yellow { color: #fbbf24; }
    .section-title.red { color: #f87171; }
    .section-title.cyan { color: #22d3ee; }
    .section-title.pink { color: #f472b6; }

    .company-card {
      background: linear-gradient(135deg, #1a1040 0%, #0f172a 100%);
      border: 1px solid #6366f1;
      border-radius: 10px;
      padding: 20px 24px;
      margin-bottom: 16px;
    }
    .company-card h3 { color: #a78bfa; font-size: 1rem; margin-bottom: 8px; }
    .company-card p { color: #cbd5e1; font-size: 0.92rem; }

    .qa-block {
      background: #0f172a;
      border-left: 3px solid #6366f1;
      border-radius: 0 8px 8px 0;
      padding: 18px 20px;
      margin-bottom: 20px;
    }
    .qa-block .question {
      color: #fbbf24;
      font-weight: 700;
      font-size: 0.95rem;
      margin-bottom: 10px;
    }
    .qa-block .answer {
      color: #cbd5e1;
      font-size: 0.9rem;
    }
    .qa-block .answer strong { color: #a78bfa; }
    .qa-block .answer em { color: #60a5fa; font-style: normal; }

    .tech-grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(180px, 1fr));
      gap: 12px;
      margin-top: 12px;
    }
    .tech-item {
      background: #0f172a;
      border: 1px solid #334155;
      border-radius: 8px;
      padding: 12px 16px;
      font-size: 0.87rem;
    }
    .tech-item .label { color: #94a3b8; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 1px; }
    .tech-item .value { color: #e2e8f0; font-weight: 600; margin-top: 4px; }

    .checklist { list-style: none; }
    .checklist li {
      padding: 10px 0;
      border-bottom: 1px solid #1e293b;
      display: flex;
      gap: 12px;
      font-size: 0.92rem;
      color: #cbd5e1;
    }
    .checklist li:last-child { border-bottom: none; }
    .checklist li .check { color: #34d399; font-size: 1rem; flex-shrink: 0; margin-top: 2px; }

    .story-card {
      background: #0f172a;
      border: 1px solid #2d3748;
      border-radius: 8px;
      padding: 18px 20px;
      margin-bottom: 16px;
    }
    .story-card .story-title { color: #f472b6; font-weight: 700; margin-bottom: 10px; font-size: 0.9rem; }
    .story-card .story-body { color: #cbd5e1; font-size: 0.88rem; line-height: 1.8; }
    .story-card .star { display: grid; grid-template-columns: 80px 1fr; gap: 8px; margin-bottom: 6px; }
    .story-card .star-label { color: #6366f1; font-weight: 700; font-size: 0.82rem; }
    .story-card .star-text { color: #cbd5e1; font-size: 0.88rem; }

    .q-ask {
      background: #0f172a;
      border-left: 3px solid #22d3ee;
      border-radius: 0 8px 8px 0;
      padding: 14px 18px;
      margin-bottom: 12px;
      font-size: 0.9rem;
      color: #e2e8f0;
    }
    .q-ask .why { color: #94a3b8; font-size: 0.8rem; margin-top: 6px; }

    .timeline {
      border-left: 2px solid #334155;
      padding-left: 24px;
      margin-left: 8px;
    }
    .timeline-item {
      position: relative;
      margin-bottom: 20px;
    }
    .timeline-item::before {
      content: '';
      position: absolute;
      left: -30px;
      top: 6px;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: #6366f1;
    }
    .timeline-item .time { color: #fbbf24; font-weight: 700; font-size: 0.85rem; margin-bottom: 4px; }
    .timeline-item .task { color: #e2e8f0; font-size: 0.9rem; }
    .timeline-item .task span { color: #94a3b8; }

    .alert {
      background: #1c1400;
      border: 1px solid #ca8a04;
      border-radius: 8px;
      padding: 16px 20px;
      margin-bottom: 20px;
      color: #fef9c3;
      font-size: 0.9rem;
    }
    .alert strong { color: #fbbf24; }

    .green-box {
      background: #052e16;
      border: 1px solid #16a34a;
      border-radius: 8px;
      padding: 16px 20px;
      color: #bbf7d0;
      font-size: 0.9rem;
      margin-bottom: 16px;
    }
    .green-box strong { color: #4ade80; }

    .pitch-box {
      background: #0f172a;
      border: 1px solid #a78bfa;
      border-radius: 10px;
      padding: 20px 24px;
      font-style: italic;
      color: #c4b5fd;
      font-size: 0.95rem;
      line-height: 1.9;
      margin-bottom: 16px;
    }

    table { width: 100%; border-collapse: collapse; font-size: 0.88rem; }
    th { background: #0f172a; color: #94a3b8; text-transform: uppercase; letter-spacing: 1px; font-size: 0.78rem; padding: 10px 14px; text-align: left; border-bottom: 2px solid #334155; }
    td { padding: 10px 14px; border-bottom: 1px solid #1e293b; color: #cbd5e1; }
    tr:last-child td { border-bottom: none; }

    @media (max-width: 640px) {
      .header, .container { padding: 24px 20px; }
      .tech-grid { grid-template-columns: repeat(2, 1fr); }
    }
  </style>
</head>
<body>

<div class="header">
  <div style="color:#6366f1;font-size:0.85rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:8px;">🎯 Interview Prep Kit</div>
  <h1>Ezyr – Founding Full Stack Developer</h1>
  <div class="meta">Candidate: Md Faiz Alam &nbsp;·&nbsp; Interview: 31 March 2026, 14:30 GMT (8:00 PM IST) &nbsp;·&nbsp; Platform: Microsoft Teams</div>
  <div class="badge">🔥 Crack This Interview</div>
</div>

<div class="container">

  <!-- KNOW THE COMPANY -->
  <div class="section">
    <div class="section-title purple"><span class="icon">🏢</span> Know The Company</div>

    <div class="company-card">
      <h3>What is Ezyr?</h3>
      <p>Ezyr is a <strong>Glass Box platform for Visual Engineering</strong>. Mission: <em>"Democratize software development for absolutely everyone."</em> Instead of hiding logic in a black box (like most no-code tools), Ezyr gives users a <strong>transparent Canvas</strong> to visually build using fundamental "Blocks" and "Subsystems" — you can see every part of what you're building. Think node-based visual programming, but production-ready.</p>
    </div>

    <div class="company-card">
      <h3>The Product in Simple Words</h3>
      <p>Imagine a canvas where you drag-and-drop logic blocks. Each block is a real, production-grade component. You connect them visually to build an app — no black box, no hidden code. You can also package your work into a reusable "Subsystem", publish it to a marketplace, and even <strong>earn money</strong> from it. Like GitHub meets Figma meets Stripe for developers.</p>
    </div>

    <div class="company-card">
      <h3>Stage & Team</h3>
      <p>Very early stage — building the core MVP. <strong>Manav Bathija</strong> and <strong>Jaanam Chandnani</strong> are the co-founders. Small team (~3-5 people based on LinkedIn). India-based. This is literally the ground floor. <strong>You'd be a founding engineer</strong> — your code will define how the product is built for years.</p>
    </div>

    <div class="alert">
      <strong>🎤 What to say when they ask "What do you know about us?"</strong><br><br>
      "Ezyr is building something genuinely different — a Glass Box approach to visual engineering. Most no-code or low-code tools treat users like passengers; they hide the logic and take away control. Ezyr flips that by making every block and subsystem transparent and composable on a canvas. The marketplace angle is smart too — it creates a network effect where the platform gets more powerful as more engineers publish subsystems. I'm excited about working on the core platform because this kind of node-based visual engine is technically challenging and the mission genuinely matters."
    </div>
  </div>

  <!-- THE ROLE -->
  <div class="section">
    <div class="section-title blue"><span class="icon">⚙️</span> What "Founding Engineer" Actually Means</div>

    <div class="green-box">
      <strong>You are NOT just writing features.</strong> As a founding engineer you're setting the foundation — architecture decisions you make in month 1 will define the product's trajectory for 3+ years. They're hiring for judgment, not just execution.
    </div>

    <table>
      <thead>
        <tr>
          <th>What They Need</th>
          <th>How Faiz Fits</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td>Build 0→1 from scratch</td>
          <td>Aivox experience building AI products at early stage</td>
        </tr>
        <tr>
          <td>Full stack (FE + BE + infra)</td>
          <td>React, Node.js, AI integration, deployed products</td>
        </tr>
        <tr>
          <td>Work directly with founders</td>
          <td>Small team experience, proactive communicator</td>
        </tr>
        <tr>
          <td>Ship fast, iterate faster</td>
          <td>1-month projects, quick prototyping background</td>
        </tr>
        <tr>
          <td>Own technical decisions</td>
          <td>AI & Full Stack Engineer — cross-domain confidence</td>
        </tr>
        <tr>
          <td>Understand product deeply</td>
          <td>Genuine interest in visual programming / canvas UIs</td>
        </tr>
      </tbody>
    </table>
  </div>

  <!-- YOUR 90-SECOND PITCH -->
  <div class="section">
    <div class="section-title green"><span class="icon">🎙️</span> Your 90-Second Opening Pitch</div>
    <p style="color:#94a3b8;font-size:0.85rem;margin-bottom:16px;">When they ask "Tell me about yourself" — say exactly this (adapt naturally):</p>

    <div class="pitch-box">
      "I'm Faiz — an AI and Full Stack Engineer from Gaya, Bihar. I've been building at the intersection of AI and full-stack for the past couple of years, most recently at Aivox where I worked on AI-driven products from the ground up — from architecture decisions all the way to deployment.
      <br><br>
      What excites me about Ezyr specifically is the canvas-based visual engineering angle. I've worked with complex state-driven UIs, node-based interactions, and real-time systems — and I can see how technically deep this problem is. Building a transparent, composable platform that actually produces production-grade apps is genuinely hard and genuinely exciting.
      <br><br>
      I'm at a stage in my career where I want to be a founding engineer — not employee #50 at a big company. I want to set architecture, shape product decisions, and build something that lasts. Ezyr feels like exactly that opportunity."
    </div>
  </div>

  <!-- LIKELY TECHNICAL AREAS -->
  <div class="section">
    <div class="section-title yellow"><span class="icon">💻</span> Technical Areas to Brush Up On Tonight</div>

    <p style="color:#94a3b8;font-size:0.85rem;margin-bottom:16px;">For an Ezyr product (visual engineering canvas + node-based system), these are the most likely technical discussion areas:</p>

    <div class="tech-grid">
      <div class="tech-item"><div class="label">Canvas/Node UI</div><div class="value">React Flow or Konva</div></div>
      <div class="tech-item"><div class="label">Frontend</div><div class="value">React + TypeScript</div></div>
      <div class="tech-item"><div class="label">State Mgmt</div><div class="value">Zustand / Redux / Context</div></div>
      <div class="tech-item"><div class="label">Backend</div><div class="value">Node.js + Express/Fastify</div></div>
      <div class="tech-item"><div class="label">Database</div><div class="value">PostgreSQL + Prisma</div></div>
      <div class="tech-item"><div class="label">Real-time</div><div class="value">WebSockets / Socket.io</div></div>
      <div class="tech-item"><div class="label">Auth</div><div class="value">JWT / NextAuth</div></div>
      <div class="tech-item"><div class="label">Infra</div><div class="value">Docker + CI/CD</div></div>
      <div class="tech-item"><div class="label">Deployment</div><div class="value">Vercel / AWS / Railway</div></div>
      <div class="tech-item"><div class="label">Code Exec</div><div class="value">Sandboxed runtimes</div></div>
    </div>

    <div style="margin-top:20px;">
      <div class="qa-block">
        <div class="question">Q: How would you build the canvas system for Ezyr's visual engine?</div>
        <div class="answer">
          "I'd start with <strong>React Flow</strong> for the node-based canvas — it's battle-tested for exactly this kind of drag-and-drop, edge-connected node graph UI and handles complex state well. Each 'Block' would be a React component registered in a type registry, so adding new block types doesn't require touching core canvas logic. Connections between blocks would be typed (you can only connect compatible ports). The underlying data model would be a simple graph structure — nodes array + edges array — stored in Zustand for local state and synced to a backend DB (PostgreSQL via Prisma) for persistence. For collaborative editing, I'd add WebSockets via Socket.io later once the core is stable."
        </div>
      </div>

      <div class="qa-block">
        <div class="question">Q: How would you design the Subsystems marketplace?</div>
        <div class="answer">
          "The marketplace is really a publishing and discovery layer on top of the block registry. A Subsystem is just a saved, packaged sub-graph — a group of connected blocks with named inputs/outputs. When a user publishes it, we serialize the graph, version it (semver), and store it in a registry (think npm but for visual blocks). The marketplace UI shows published subsystems with ratings, usage count, and a live preview. Payments can be handled via Stripe Connect — we take a platform fee, rest goes to the creator. Discovery uses full-text search on block metadata + tags."
        </div>
      </div>

      <div class="qa-block">
        <div class="question">Q: How do you safely execute user-defined logic blocks?</div>
        <div class="answer">
          "This is the hardest problem in the product. User-defined blocks that execute code need to run in isolation — you can't let one user's code affect another's or access the host system. Options: <strong>1)</strong> VM2 or isolated-vm in Node.js for server-side sandboxing, <strong>2)</strong> WebAssembly (Wasm) for client-side sandboxed execution, <strong>3)</strong> Docker containers per execution for maximum isolation (more expensive). I'd start with isolated-vm for MVP speed, document the security model clearly, and move to containerized execution as the platform scales."
        </div>
      </div>

      <div class="qa-block">
        <div class="question">Q: What's your approach to building the MVP vs. building for scale?</div>
        <div class="answer">
          "At this stage, I'd resist over-engineering. Start with a <strong>modular monolith</strong> — React frontend, Node.js backend, PostgreSQL. Clean module boundaries inside the monolith so we can split later. No microservices yet — that's premature complexity. Use feature flags to ship incrementally. Set up observability early (logging, error tracking with Sentry) because you need to know what's breaking in production before you can fix it. Scale decisions should be data-driven — move to microservices only when a specific bottleneck demands it."
        </div>
      </div>
    </div>
  </div>

  <!-- BEHAVIORAL QUESTIONS -->
  <div class="section">
    <div class="section-title red"><span class="icon">🧠</span> Behavioral Questions + Strong Answers</div>

    <div class="story-card">
      <div class="story-title">Q: Tell me about a time you built something from scratch.</div>
      <div class="star">
        <div class="star-label">SITUATION</div>
        <div class="star-text">At Aivox, we had to build [describe your biggest 0-to-1 project — AI feature, tool, or platform].</div>
      </div>
      <div class="star">
        <div class="star-label">TASK</div>
        <div class="star-text">I was responsible for both the frontend and backend — no existing codebase to build on.</div>
      </div>
      <div class="star">
        <div class="star-label">ACTION</div>
        <div class="star-text">I started by mapping out the data model, then set up the backend API, then built the UI. I made the call to use [your tech choices] because [reason — speed, team familiarity, scalability].</div>
      </div>
      <div class="star">
        <div class="star-label">RESULT</div>
        <div class="star-text">We shipped in [X weeks/months], it handled [Y users/requests], and [business outcome].</div>
      </div>
    </div>

    <div class="story-card">
      <div class="story-title">Q: Why did you leave Aivox? (Be ready for this!)</div>
      <div class="star-text" style="color:#cbd5e1;font-size:0.88rem;">
        Keep it positive and forward-focused: <em>"I learned a lot at Aivox — especially about building AI products fast in a small team setting. I made the decision to move on because I wanted to find a role where I could have even more ownership and impact from day one — a true founding engineer role where I'm shaping not just the code but the product and culture. Ezyr is exactly that."</em>
        <br><br>
        Do NOT say: "no callbacks", "unemployed for a month", or anything negative.
      </div>
    </div>

    <div class="story-card">
      <div class="story-title">Q: How do you handle being the only engineer / very small team?</div>
      <div class="star-text" style="color:#cbd5e1;font-size:0.88rem;">
        "I thrive in that environment. When you're the only engineer, every decision is yours — which is exhilarating and motivating. I focus on: <strong>1)</strong> Writing code that's easy for future-me (or the next hire) to understand, <strong>2)</strong> Communicating architecture decisions to non-technical co-founders clearly, <strong>3)</strong> Shipping working software over perfect software in the early days, <strong>4)</strong> Building systems that don't require me to babysit them in production."
      </div>
    </div>

    <div class="story-card">
      <div class="story-title">Q: Describe a technical decision you made that you later regretted.</div>
      <div class="star-text" style="color:#cbd5e1;font-size:0.88rem;">
        Pick something real but not catastrophic. Show <strong>self-awareness</strong> and <strong>learning</strong>. Example: "Early on at Aivox, I chose [X technology] thinking it would save time. What I underestimated was [the tradeoff]. When it became a problem, I [migrated / abstracted / refactored]. What I'd do differently: evaluate the long-term maintenance cost, not just the short-term shipping speed." The key is: they're testing for intellectual honesty, not perfection.
      </div>
    </div>

    <div class="story-card">
      <div class="story-title">Q: Where do you see yourself in 2 years?</div>
      <div class="star-text" style="color:#cbd5e1;font-size:0.88rem;">
        "Honestly, I see myself having grown with Ezyr — from founding engineer to technical lead, having helped build a platform that thousands of developers use. I want to go deep on the visual engineering problem space, hire and mentor the next few engineers, and be someone the founders trust completely on the technical side. I'm not looking for a stepping stone. I want to build something I'm proud of."
      </div>
    </div>
  </div>

  <!-- QUESTIONS TO ASK THEM -->
  <div class="section">
    <div class="section-title cyan"><span class="icon">🙋</span> 8 Killer Questions to Ask Them</div>
    <p style="color:#94a3b8;font-size:0.85rem;margin-bottom:16px;">These show you're thinking like a founder, not just a job seeker. Ask 3-4 of these.</p>

    <div class="q-ask">
      What does the current tech stack look like, and are there any architectural decisions you're still figuring out?
      <div class="why">→ Shows technical depth + willingness to engage with real problems</div>
    </div>
    <div class="q-ask">
      What does the MVP look like — what's the first version you want to ship, and by when?
      <div class="why">→ Shows you think in terms of deliverables and timelines</div>
    </div>
    <div class="q-ask">
      How do you envision the Founding Engineer's role evolving as the team grows?
      <div class="why">→ Shows long-term thinking and career alignment</div>
    </div>
    <div class="q-ask">
      What's the biggest technical challenge you're currently wrestling with?
      <div class="why">→ Opens a real technical conversation where you can show value</div>
    </div>
    <div class="q-ask">
      How do the co-founders think about the balance between building fast vs. building right?
      <div class="why">→ Reveals culture and expectations around quality</div>
    </div>
    <div class="q-ask">
      Who are your early users / design partners, and how are they involved in shaping the product?
      <div class="why">→ Shows product thinking, not just engineering</div>
    </div>
    <div class="q-ask">
      What does success look like for this role in the first 90 days?
      <div class="why">→ Sets expectations and shows results-orientation</div>
    </div>
    <div class="q-ask">
      Why are you building Ezyr now — what made you both commit to this problem?
      <div class="why">→ Builds personal connection with founders and their story</div>
    </div>
  </div>

  <!-- WHAT TO SHOWCASE FROM YOUR WORK -->
  <div class="section">
    <div class="section-title pink"><span class="icon">🚀</span> Projects / Work to Reference</div>
    <p style="color:#94a3b8;font-size:0.85rem;margin-bottom:16px;">Have 3 concrete projects ready with impact numbers. For each one, know: what you built, what stack, what decisions you made, and what the outcome was.</p>

    <div class="qa-block">
      <div class="question">📌 Project 1: Most complex full-stack thing you built at Aivox</div>
      <div class="answer">Be ready to walk through the architecture on a whiteboard/call. Know: data model, API design, frontend state management, any AI integration. Bonus: if you have a live demo or GitHub link, share it.</div>
    </div>
    <div class="qa-block">
      <div class="question">📌 Project 2: Something with a visual / interactive UI (canvas, drag-drop, real-time)</div>
      <div class="answer">Even if basic — shows you understand the UI challenge Ezyr is solving. If you don't have one, mention you've explored React Flow or similar tools and understand the state management complexity.</div>
    </div>
    <div class="qa-block">
      <div class="question">📌 Project 3: Fastest thing you ever shipped solo</div>
      <div class="answer">Speed matters at a founding stage. Pick a project you shipped in days/a week — shows you can move fast without a team supporting you.</div>
    </div>
  </div>

  <!-- 24-HOUR PREP TIMELINE -->
  <div class="section">
    <div class="section-title green"><span class="icon">⏰</span> Your Prep Plan — Next 24 Hours</div>

    <div class="timeline">
      <div class="timeline-item">
        <div class="time">Tonight (2–3 hours)</div>
        <div class="task">1. Read this whole document and internalize your pitch. <span>Practice it out loud 3x.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">Tonight</div>
        <div class="task">2. Go to ezyr.io and spend 20 mins clicking through the product. <span>Note 2-3 specific things that excite or intrigue you technically.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">Tonight</div>
        <div class="task">3. Open GitHub/your portfolio. Pick your best 3 projects. <span>For each one, write 3 bullet points: what, how, result.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">Tonight</div>
        <div class="task">4. Skim React Flow docs (reactflow.dev) for 30 mins. <span>You don't need to master it — just understand the mental model so you can speak to it.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">Tomorrow Morning</div>
        <div class="task">5. Re-read your opening pitch. Say it out loud in the mirror. <span>Time it — should be 60-90 seconds.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">1 Hour Before</div>
        <div class="task">6. Test Microsoft Teams. Check camera, mic, lighting. <span>Good lighting = confidence boost. Sit in a clean, quiet space.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">30 Mins Before</div>
        <div class="task">7. Reread the "Questions to Ask Them" section. <span>Pick 4 you want to ask. Write them on a notepad.</span></div>
      </div>
      <div class="timeline-item">
        <div class="time">At 8:00 PM IST</div>
        <div class="task">8. Join 2 mins early. Camera on. Smile. You've got this. 🔥 <span></span></div>
      </div>
    </div>
  </div>

  <!-- MINDSET -->
  <div class="section" style="border-color:#6366f1;background:linear-gradient(135deg,#1a1040,#0f172a);">
    <div class="section-title purple"><span class="icon">🧘</span> Mindset Going In</div>
    <div style="color:#c4b5fd;font-size:0.95rem;line-height:2;">
      You are not begging for a job. <strong>You are deciding if this is the right startup for you.</strong>
      <br><br>
      They've already screened 100+ applicants and chose to interview <em>you</em>. The shortlist means you passed their filter. Now it's a conversation between two parties who might build something great together.
      <br><br>
      Come in as a peer — curious, confident, and genuinely excited about the problem. Ask smart questions. Be honest about what you don't know. Show your thinking, not just your answers.
      <br><br>
      <strong>One thing to remember: Founding engineers are not hired for what they know. They're hired for how they think.</strong> Show them you think like a builder, not just a coder.
    </div>
  </div>

  <div style="text-align:center;padding:20px 0;color:#4b5563;font-size:0.82rem;">
    Prep kit generated by Claude · Interview: 31 March 2026 · Go get it, Faiz 🔥
  </div>

</div>
</body>
</html>