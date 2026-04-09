// ═══════════════════════════════════════════════════════════════════════
// Austin Portfolio Chatbot – Smart Knowledge-Based Assistant
// No external API needed – self-contained with full portfolio knowledge
// ═══════════════════════════════════════════════════════════════════════

(function () {
  'use strict';

  /* ── Knowledge Base ───────────────────────────────────────────────── */
  const KB = {
    greeting: {
      keywords: ['hi', 'hello', 'hey', 'hola', 'sup', 'yo', 'howdy', 'greetings', 'good morning', 'good evening', 'good afternoon'],
      response: `Hey there! 👋 I'm Austin's portfolio assistant. I can help you learn about his <b>services</b>, <b>projects</b>, <b>experience</b>, <b>skills</b>, or how to <b>get in touch</b>. What would you like to know?`
    },

    about: {
      keywords: ['who', 'about', 'austin', 'yourself', 'tell me', 'introduce', 'background', 'bio', 'describe'],
      response: `Austin is a <b>Next-Level Creative Technologist</b> — a multi-disciplinary digital creator who spans the full spectrum from pixel-perfect UIs and full stack web apps to scroll-stopping content and brand systems.<br><br>He embraces <b>Gen AI</b> and <b>vibe coding</b> workflows to build smarter, faster, and more intuitive experiences. His philosophy: <i>"Designer by eye. Developer by logic. AI-powered by default."</i><br><br>He's mastered <b>6 disciplines</b>, completed <b>20+ projects</b>, and maintains <b>100% ownership</b> across all his work.`
    },

    services: {
      keywords: ['service', 'offer', 'provide', 'what do you do', 'what can you do', 'help with', 'work', 'capabilities', 'skills offered'],
      response: `Austin offers <b>6 premium services</b>:<br><br>
<b>01.</b> 🎬 <b>Show Reel & AI Content</b> – Professional edits, reels, aftermovies, ads and AI content that stop the scroll and convert.<br>
<b>02.</b> 🎨 <b>Graphic Designing</b> – Visual language systems and brand assets that tell a coherent, compelling story.<br>
<b>03.</b> 📱 <b>Social Media Management</b> – Content strategy, management, Meta ads and more to grow presence and drive engagement.<br>
<b>04.</b> 🖥️ <b>UI/UX Design</b> – Clean, user-first interfaces with precision and purpose.<br>
<b>05.</b> 🤖 <b>Gen AI & Vibe Coding</b> – AI tooling woven into every creative and technical pipeline.<br>
<b>06.</b> 💻 <b>Full Stack Development</b> – Building smarter web apps with AI-assisted workflows and modern frameworks.<br><br>
<a href="#services">→ View all services</a>`
    },

    projects: {
      keywords: ['project', 'portfolio', 'work sample', 'showcase', 'completed', 'examples', 'see your work', 'show work'],
      response: `Austin has completed <b>20+ projects</b> across multiple categories:<br><br>
🎬 <b>Videos (21+)</b> – AfterMovies, ad campaigns, podcasts, BTS, promos, event campaigns, and launch videos on YouTube & Instagram.<br>
🎨 <b>Posters (20+)</b> – Event campaigns, magazine covers, admission ads, social media ads, invitations, and special day posters.<br>
🤖 <b>AI Videos (6+)</b> – Product ads, event campaigns, special day content, and informative ads — all AI-generated.<br>
💻 <b>Web Development (1)</b> – "FromZero" — a full stack web application.<br><br>
<a href="/projects.html">→ Browse all projects</a>`
    },

    videos: {
      keywords: ['video', 'aftermovie', 'reel', 'youtube', 'film', 'footage', 'edit', 'editing', 'production', 'promo', 'podcast'],
      response: `Austin has produced <b>21+ professional videos</b> including:<br><br>
• 🎥 <b>AfterMovies</b> – Full event recap films for cultural fests and tech symposiums<br>
• 📺 <b>Ad Campaigns</b> – Scroll-stopping promotional shorts and ads<br>
• 🎙️ <b>Podcasts</b> – Professional podcast-format video content<br>
• 🎬 <b>Event Campaigns</b> – Multi-platform promotional videos (YouTube + Instagram)<br>
• 🚀 <b>Launch Videos & Promos</b> – High-energy product and event teasers<br><br>
All available on YouTube & Instagram. <a href="/projects.html">→ Watch them here</a>`
    },

    posters: {
      keywords: ['poster', 'design', 'graphic', 'flyer', 'banner', 'visual', 'branding', 'magazine', 'cover', 'print'],
      response: `Austin has designed <b>20+ stunning posters</b> across categories:<br><br>
• 🎪 <b>Event Campaigns</b> – Foam parties, concerts, college fests<br>
• 📰 <b>Magazine Covers</b> – Professional publication designs<br>
• 🎓 <b>Admission Ads</b> – CS, Engineering, MBA, MSW, Hotel Management programs<br>
• 📢 <b>Social Media Ads</b> – Scroll-stopping digital promotions<br>
• 💌 <b>Invitations & Special Days</b> – Onam, New Year, and ceremonial posters<br><br>
<a href="/projects.html">→ View the poster gallery</a>`
    },

    ai_content: {
      keywords: ['ai video', 'artificial intelligence', 'ai content', 'ai generated', 'runway', 'veo', 'higgsfield', 'generated', 'ai-powered'],
      response: `Austin is a specialist in <b>AI-powered content creation</b>:<br><br>
• 🤖 <b>6+ AI Videos</b> produced using tools like <b>Runway, Google Veo,</b> and <b>Higgsfield</b><br>
• 🎯 Product ads, event campaigns, and informative content — all AI-generated<br>
• 🔊 AI voiceovers and audio using <b>ElevenLabs</b> and <b>Suno</b><br>
• ⚡ Cuts production time without cutting quality<br><br>
He integrates generative AI workflows into every creative pipeline. <a href="/projects.html">→ See AI videos</a>`
    },

    experience: {
      keywords: ['experience', 'Experience', 'job', 'career', 'worked', 'company', 'employment', 'role', 'position', 'history', 'resume', 'cv'],
      response: `Austin's professional experience:<br><br>
<b>🎬 Video Editor & Social Media Manager</b><br>
<i>Naipunnya Institution (Autonomous) | 2023–2026</i><br>
Edited 15+ event recap videos/year, handled end-to-end post-production, motion graphics, ran official social media handles, and integrated AI into institutional video production.<br><br>
<b>💻 IT Trainee</b><br>
<i>Naipunnya Institution (Autonomous) | 2023–2026</i><br>
Managed 100+ lab systems, provided technical support for college events, AV coordination, and system maintenance.<br><br>
<b>🚀 Freelance Creative & AI Content Specialist</b><br>
<i>Self-Employed | 2024–Present</i><br>
Delivers high-quality creative work for clients across branding, content, social media, and Meta ad campaigns using cutting-edge AI tools.<br><br>
<a href="https://canva.link/zhbos7abno6ynzo" target="_blank">→ View full CV</a>`
    },

    skills: {
      keywords: ['skill', 'tech', 'stack', 'software', 'tool', 'technology', 'know', 'proficient', 'use', 'program'],
      response: `Austin works with a powerful toolkit:<br><br>
<b>🎨 Creative Suite:</b> Adobe Premiere Pro, After Effects, Photoshop, Canva, Figma<br>
<b>💻 Development:</b> HTML/CSS, Full Stack Web Dev, Stitch<br>
<b>🤖 AI Tools:</b> GPT, Claude, Gemini, Higgsfield, Runway, Google Veo, ElevenLabs, Suno<br><br>
His disciplines: <b>Full Stack Dev, UI/UX Design, Gen AI Workflows, Video Editing, AI Video Editing, Graphic Designing, Motion Graphics, Vibe Coding, Social Strategy</b>`
    },

    contact: {
      keywords: ['contact', 'reach', 'email', 'hire', 'connect', 'message', 'talk', 'get in touch', 'collaborate', 'freelance', 'available'],
      response: `You can reach Austin through:<br><br>
📧 <b>Email:</b> <a href="mailto:austinpinesh5@gmail.com">austinpinesh5@gmail.com</a><br>
💼 <b>LinkedIn:</b> <a href="https://www.linkedin.com/in/austinpinesh" target="_blank">linkedin.com/in/austinpinesh</a><br>
🐙 <b>GitHub:</b> <a href="https://github.com/Austinpinesh" target="_blank">github.com/Austinpinesh</a><br>
📸 <b>Instagram:</b> <a href="https://www.instagram.com/au.s.t.in.__/" target="_blank">@au.s.t.in.__</a><br><br>
He's currently open for freelance projects and collaborations! <a href="#contact">→ Start a conversation</a>`
    },

    pricing: {
      keywords: ['price', 'cost', 'rate', 'charge', 'budget', 'how much', 'pricing', 'quote', 'fee', 'payment'],
      response: `Austin offers competitive freelance rates tailored to each project. Pricing depends on scope, timeline, and complexity.<br><br>
For a custom quote, reach out directly:<br>
📧 <a href="mailto:austinpinesh5@gmail.com">austinpinesh5@gmail.com</a><br><br>
He's known for delivering <b>high-quality work</b> at fair rates with fast turnaround. <a href="#contact">→ Get in touch</a>`
    },

    web_dev: {
      keywords: ['web development', 'website', 'full stack', 'frontend', 'backend', 'coding', 'app', 'web app', 'development', 'vite', 'react', 'next'],
      response: `Austin builds modern web applications using:<br><br>
• 💻 <b>Frontend:</b> HTML, CSS, JavaScript, Vite<br>
• 🎨 <b>UI/UX:</b> Figma, Stitch — pixel-perfect interfaces<br>
• 🤖 <b>AI-Assisted:</b> Vibe coding workflows with Gen AI tools<br><br>
His web project <b>"FromZero"</b> is a full stack application showcasing his dev capabilities. He's currently expanding into full stack development with modern frameworks.<br><br>
<a href="/projects.html">→ See web projects</a>`
    },

    social_media: {
      keywords: ['social media', 'instagram', 'facebook', 'meta ads', 'marketing', 'content strategy', 'social', 'engagement', 'followers'],
      response: `Austin offers end-to-end <b>Social Media Management</b>:<br><br>
• 📊 Content strategy and planning<br>
• 📱 Platform management (Instagram, Facebook, etc.)<br>
• 🎯 <b>Meta Ad Campaigns</b> that grow reach and drive real engagement<br>
• 📈 Analytics-driven optimization<br>
• 🎬 Video + graphic content creation for social platforms<br><br>
He ran the official college social media handles at Naipunnya Institution, maximizing event reach. <a href="#services">→ Learn more</a>`
    },

    uiux: {
      keywords: ['ui', 'ux', 'user interface', 'user experience', 'figma', 'wireframe', 'prototype', 'interface', 'layout'],
      response: `Austin creates <b>clean, user-first interfaces</b> with precision and purpose:<br><br>
• 🎨 <b>Design Tools:</b> Figma, Stitch, Adobe Photoshop<br>
• 🖥️ Responsive web design and mobile-first layouts<br>
• 🧩 Component-based design systems<br>
• ⚡ AI-accelerated prototyping with vibe coding<br><br>
His design philosophy: aesthetics meet functionality, creating polished, user-first products.`
    },

    philosophy: {
      keywords: ['philosophy', 'approach', 'vision', 'mission', 'believe', 'motto', 'style', 'method', 'methodology'],
      response: `Austin's creative philosophy:<br><br>
<i>"Designer by eye. Developer by logic. AI-powered by default."</i><br><br>
• 🎯 <b>Integrity-focused</b> — 100% ownership maintained on all work<br>
• ⚡ <b>AI-first</b> — Generative AI woven into every creative and technical pipeline<br>
• 🔄 <b>Cross-disciplinary</b> — Spanning visual design, motion content, and emerging tech<br>
• 🚀 <b>Future-thinking</b> — "The future belongs to those who can think creatively and code confidently."<br><br>
He thrives at the intersection of aesthetics and functionality.`
    },

    thanks: {
      keywords: ['thank', 'thanks', 'thx', 'appreciate', 'helpful', 'great', 'awesome', 'cool', 'nice', 'perfect'],
      response: `You're welcome! 😊 Glad I could help. If you have more questions about Austin's work, don't hesitate to ask! You can also <a href="#contact">reach out directly</a> to start a collaboration.`
    },

    goodbye: {
      keywords: ['bye', 'goodbye', 'later', 'see you', 'gotta go', 'cya', 'exit', 'quit', 'close'],
      response: `Thanks for visiting! 👋 If you'd like to work with Austin or have more questions, you can always come back or <a href="mailto:austinpinesh5@gmail.com">drop him an email</a>. Have a great day! ✨`
    }
  };

  const fallbackResponses = [
    `I'm not sure about that, but I can help with info about Austin's <b>services</b>, <b>projects</b>, <b>experience</b>, <b>skills</b>, or <b>contact details</b>. What would you like to explore?`,
    `Hmm, I don't have that specific info, but try asking about Austin's <b>portfolio</b>, <b>background</b>, or <b>how to get in touch</b>! 🚀`,
    `That's outside my current knowledge, but I'm great at sharing details about Austin's <b>work</b>, <b>services</b>, and <b>creative process</b>. Ask me anything about those!`
  ];

  const quickActions = [
    { label: '💼 Services', text: 'What services does Austin offer?' },
    { label: '🎬 Projects', text: 'Show me Austin\'s projects' },
    { label: '📋 Experience', text: 'What is Austin\'s experience?' },
    { label: '📨 Contact', text: 'How can I connect with Austin?' },
    { label: '🤖 AI Skills', text: 'What AI tools does he use?' },
    { label: '👤 About', text: 'Who is Austin?' }
  ];

  /* ── Match Intent ─────────────────────────────────────────────────── */
  function matchIntent(input) {
    const lower = input.toLowerCase().trim();

    // Score each category
    let bestMatch = null;
    let bestScore = 0;

    for (const [key, data] of Object.entries(KB)) {
      let score = 0;
      for (const kw of data.keywords) {
        if (lower.includes(kw)) {
          // Longer keyword matches = higher confidence
          score += kw.length;
        }
      }
      if (score > bestScore) {
        bestScore = score;
        bestMatch = key;
      }
    }

    if (bestMatch && bestScore > 0) {
      return KB[bestMatch].response;
    }

    return fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)];
  }

  /* ── Inject HTML ──────────────────────────────────────────────────── */
  function injectChatbotHTML() {
    const wrapper = document.createElement('div');
    wrapper.id = 'chatbot-widget';
    wrapper.innerHTML = `
      <!-- Toggle Button -->
      <button class="chatbot-toggle" id="chatbotToggle" aria-label="Open chat assistant">
        <span class="toggle-icon material-symbols-outlined">chat</span>
        <span class="chatbot-badge" id="chatbotBadge">1</span>
      </button>

      <!-- Chat Window -->
      <div class="chatbot-window" id="chatbotWindow">
        <div class="chatbot-header">
          <div class="chatbot-avatar">
            <span class="material-symbols-outlined">smart_toy</span>
          </div>
          <div class="chatbot-header-info">
            <div class="chatbot-header-name">Austin's Assistant</div>
            <div class="chatbot-header-status">Online — Ask me anything</div>
          </div>
          <button class="chatbot-close" id="chatbotClose" aria-label="Close chat">
            <span class="material-symbols-outlined">close</span>
          </button>
        </div>

        <div class="chatbot-messages" id="chatbotMessages"></div>

        <div class="chatbot-suggestions" id="chatbotSuggestions"></div>

        <div class="chatbot-input-area">
          <input type="text" class="chatbot-input" id="chatbotInput"
                 placeholder="Ask about services, projects, skills..."
                 autocomplete="off" />
          <button class="chatbot-send" id="chatbotSend" aria-label="Send message">
            <span class="material-symbols-outlined">send</span>
          </button>
        </div>
      </div>
    `;
    document.body.appendChild(wrapper);
  }

  /* ── Render Helpers ───────────────────────────────────────────────── */
  function createMsgEl(html, type) {
    const msg = document.createElement('div');
    msg.className = `chat-msg ${type}`;

    const avatar = document.createElement('div');
    avatar.className = 'chat-msg-avatar';
    avatar.innerHTML = type === 'bot'
      ? '<span class="material-symbols-outlined" style="font-size:14px;">smart_toy</span>'
      : '<span class="material-symbols-outlined" style="font-size:14px;">person</span>';

    const bubble = document.createElement('div');
    bubble.className = 'chat-msg-bubble';
    bubble.innerHTML = html;

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    return msg;
  }

  function createTypingEl() {
    const msg = document.createElement('div');
    msg.className = 'chat-msg bot';
    msg.id = 'chatbot-typing';

    const avatar = document.createElement('div');
    avatar.className = 'chat-msg-avatar';
    avatar.innerHTML = '<span class="material-symbols-outlined" style="font-size:14px;">smart_toy</span>';

    const bubble = document.createElement('div');
    bubble.className = 'chat-msg-bubble';
    bubble.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';

    msg.appendChild(avatar);
    msg.appendChild(bubble);
    return msg;
  }

  function scrollToBottom() {
    const container = document.getElementById('chatbotMessages');
    if (container) {
      requestAnimationFrame(() => {
        container.scrollTop = container.scrollHeight;
      });
    }
  }

  /* ── Render Suggestions ───────────────────────────────────────────── */
  function renderSuggestions() {
    const container = document.getElementById('chatbotSuggestions');
    if (!container) return;
    container.innerHTML = '';
    quickActions.forEach(action => {
      const chip = document.createElement('button');
      chip.className = 'suggestion-chip';
      chip.textContent = action.label;
      chip.addEventListener('click', () => {
        handleUserMessage(action.text);
      });
      container.appendChild(chip);
    });
  }

  /* ── Handle Message ───────────────────────────────────────────────── */
  let isProcessing = false;

  function handleUserMessage(text) {
    if (isProcessing || !text.trim()) return;
    isProcessing = true;

    const messagesEl = document.getElementById('chatbotMessages');
    const inputEl = document.getElementById('chatbotInput');

    // Add user message
    messagesEl.appendChild(createMsgEl(text, 'user'));
    scrollToBottom();

    // Clear input
    if (inputEl) inputEl.value = '';

    // Show typing
    const typingEl = createTypingEl();
    messagesEl.appendChild(typingEl);
    scrollToBottom();

    // Simulate "thinking" delay for natural feel
    const delay = 600 + Math.random() * 800;
    setTimeout(() => {
      // Remove typing indicator
      const t = document.getElementById('chatbot-typing');
      if (t) t.remove();

      // Get response
      const response = matchIntent(text);
      messagesEl.appendChild(createMsgEl(response, 'bot'));
      scrollToBottom();
      isProcessing = false;
    }, delay);
  }

  /* ── Initialize ───────────────────────────────────────────────────── */
  function init() {
    injectChatbotHTML();

    const toggle = document.getElementById('chatbotToggle');
    const window_ = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('chatbotClose');
    const input = document.getElementById('chatbotInput');
    const sendBtn = document.getElementById('chatbotSend');
    const badge = document.getElementById('chatbotBadge');
    const messagesEl = document.getElementById('chatbotMessages');

    let isOpen = false;
    let hasGreeted = false;

    // Show badge after 2 seconds
    setTimeout(() => {
      if (!isOpen && badge) badge.classList.add('visible');
    }, 2000);

    function openChat() {
      isOpen = true;
      window_.classList.add('open');
      toggle.classList.add('active');
      badge.classList.remove('visible');

      // Icon swap
      toggle.querySelector('.toggle-icon').textContent = 'close';

      if (!hasGreeted) {
        hasGreeted = true;
        // Welcome message + suggestions
        setTimeout(() => {
          const welcomeMsg = `Hey there! 👋 Welcome to <b>Austin's portfolio</b>. I'm here to help you explore his work, services, and skills. What would you like to know?`;
          messagesEl.appendChild(createMsgEl(welcomeMsg, 'bot'));
          scrollToBottom();
          renderSuggestions();
        }, 300);
      }

      setTimeout(() => input.focus(), 400);
    }

    function closeChat() {
      isOpen = false;
      window_.classList.remove('open');
      toggle.classList.remove('active');
      toggle.querySelector('.toggle-icon').textContent = 'chat';
    }

    // Toggle
    toggle.addEventListener('click', () => {
      if (isOpen) closeChat();
      else openChat();
    });

    // Close button
    closeBtn.addEventListener('click', closeChat);

    // Send on button click
    sendBtn.addEventListener('click', () => {
      handleUserMessage(input.value);
    });

    // Send on Enter
    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleUserMessage(input.value);
      }
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) closeChat();
    });

    // Close on click outside (mobile-friendly)
    document.addEventListener('click', (e) => {
      if (isOpen && !window_.contains(e.target) && !toggle.contains(e.target)) {
        closeChat();
      }
    });
  }

  // Boot when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
