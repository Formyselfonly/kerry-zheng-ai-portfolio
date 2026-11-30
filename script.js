const yearNode = document.querySelector("#year");
if (yearNode) {
  yearNode.textContent = new Date().getFullYear();
}

const translations = {
  zh: {
    "nav.strengths": "优势",
    "nav.skills": "技能",
    "nav.projects": "项目",
    "nav.contact": "联系",
    "lang.toggle": "English",
    "hero.lede":
      "三年 AI + 后端工程经验，专注构建可落地的 AI Agent、RAG 知识库、Long-term Memory 与多场景对话系统。",
    "hero.contact": "联系我",
    "hero.metricExperience": "年 AI 与后端经验",
    "hero.metricOwner": "独立模块设计与跨团队交付",
    "strengths.title": "把大模型能力做成稳定产品",
    "strengths.agentTitle": "AI Agent 从 0 到 1",
    "strengths.agentBody":
      "覆盖 Prompt、RAG、Tools、Workflow、Memory 与接口服务，能从业务问题拆到可交付系统。",
    "strengths.memoryTitle": "长对话记忆与一致性",
    "strengths.memoryBody": "围绕角色扮演、陪伴对话和客服场景，设计长期记忆、短期上下文和检索注入策略。",
    "strengths.backendTitle": "后端工程化落地",
    "strengths.backendBody": "熟悉 Python、FastAPI、Kafka、Docker、Linux 与 CI 流程，支持高并发 Agent 调用与异步任务。",
    "strengths.businessTitle": "真实业务场景经验",
    "strengths.businessBody": "参与情感陪伴、智能客服、游戏 NPC、AI 风控与 AI 产品评测等产品。",
    "skills.title": "面向 AI 产品交付的技能栈",
    "projects.title": "个人商业项目开源版",
    "projects.dafeiyuTitle": "大肥鱼鱼咖",
    "projects.dafeiyuBody":
      "基于 AstrBot 魔改的 QQ 官方 AI 机器人 SaaS：fish-console 用户中心、付费与接鱼绑定，托管对话引擎，免本地部署养鱼。",
    "projects.viewProject": "查看项目",
    "projects.investBody": "基于均线策略的投资提醒机器人，接入行情数据并通过 Telegram 推送趋势与触及信号。",
    "projects.guardBody": "基于知识库和 AI 的 Telegram Bot，用于远程工作面试、招聘信息与岗位风险识别。",
    "projects.liveDemo": "在线展示",
    "projects.agentCoreBody": "基于 Prompt 工程实现八种主流 AI Agent 设计模式，适合学习和复用 Agent 架构思路。",
    "projects.portraitBody": "人脸识别与 AI 视频换脸项目，探索 AIGC 在视觉生成方向的应用。",
    "education.title": "教育背景",
    "education.yangtze": "长江大学",
    "education.master": "电子信息（人工智能）硕士 · 2022.09 - 2025.06",
    "education.hubei": "湖北师范大学",
    "education.bachelor": "电子信息工程本科 · 2018.09 - 2022.06",
    "honors.title": "论文与荣誉",
    "honors.paperTitle": "SCI 论文",
    "honors.paperBody": "MemoryRepository for AI NPC · 大模型与长对话记忆方向",
    "honors.scholarshipTitle": "研究生国家奖学金",
    "honors.scholarshipBody": "2024 年获得",
    "honors.cet": "英语六级",
    "contact.title": "一起构建更可靠的 AI Agent 产品",
    "contact.body": "欢迎联系我讨论 AI Agent、RAG、Long-term Memory、智能客服、情感陪伴和 AI 产品评测相关机会。",
    "footer.backTop": "返回顶部",
  },
  en: {
    "nav.strengths": "Strengths",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.contact": "Contact",
    "lang.toggle": "中文",
    "hero.lede":
      "AI engineer with 3+ years of AI and backend experience, focused on production-ready AI Agents, RAG systems, long-term memory, and multi-turn conversational products.",
    "hero.contact": "Contact Me",
    "hero.metricExperience": "years in AI and backend engineering",
    "hero.metricOwner": "Independent module ownership and cross-team delivery",
    "strengths.title": "Turning LLM capabilities into reliable products",
    "strengths.agentTitle": "AI Agent from 0 to 1",
    "strengths.agentBody":
      "Hands-on across Prompt, RAG, Tools, Workflow, Memory, and API services, translating business problems into shippable systems.",
    "strengths.memoryTitle": "Long-term conversation memory",
    "strengths.memoryBody":
      "Designed long-term memory, short-term context, and retrieval injection strategies for roleplay, companion, and customer-support scenarios.",
    "strengths.backendTitle": "Backend engineering for AI",
    "strengths.backendBody":
      "Experienced with Python, FastAPI, Kafka, Docker, Linux, and CI workflows for high-concurrency Agent calls and async processing.",
    "strengths.businessTitle": "Real-world AI product experience",
    "strengths.businessBody":
      "Delivered systems across emotional companion apps, customer service, game NPCs, AI risk control, and AI product evaluation.",
    "skills.title": "A stack built for AI product delivery",
    "projects.title": "Open-source editions of personal commercial projects",
    "projects.dafeiyuTitle": "Da Fei Yu Cafe",
    "projects.dafeiyuBody":
      "QQ official AI bot SaaS built on a customized AstrBot stack: fish-console, billing, bot onboarding, and a hosted chat engine—no local deploy.",
    "projects.viewProject": "View Project",
    "projects.investBody":
      "An investment alert bot that watches moving-average signals and sends Telegram notifications for trend and touch alerts.",
    "projects.guardBody":
      "A Telegram bot powered by a knowledge base and AI, used to screen remote-job interviews, postings, and role-related risks.",
    "projects.liveDemo": "Live Demo",
    "projects.agentCoreBody":
      "An implementation of eight mainstream AI Agent design patterns based on prompt engineering, useful for learning and reuse.",
    "projects.portraitBody":
      "A face recognition and AI video face-swap project exploring visual-generation use cases in AIGC.",
    "education.title": "Education",
    "education.yangtze": "Yangtze University",
    "education.master": "M.Eng. in Electronic Information, Artificial Intelligence · 2022.09 - 2025.06",
    "education.hubei": "Hubei Normal University",
    "education.bachelor": "B.Eng. in Electronic Information Engineering · 2018.09 - 2022.06",
    "honors.title": "Publication & Honors",
    "honors.paperTitle": "SCI Paper",
    "honors.paperBody": "MemoryRepository for AI NPC · LLM and long-conversation memory research",
    "honors.scholarshipTitle": "National Scholarship for Graduate Students",
    "honors.scholarshipBody": "Awarded in 2024",
    "honors.cet": "College English Test Band 6",
    "contact.title": "Let’s build more reliable AI Agent products",
    "contact.body":
      "Open to conversations around AI Agents, RAG, long-term memory, customer support, emotional companion systems, and AI product evaluation.",
    "footer.backTop": "Back to top",
  },
};

const languageToggle = document.querySelector("[data-lang-toggle]");
const savedLanguage = localStorage.getItem("portfolio-language");
let currentLanguage = savedLanguage === "en" ? "en" : "zh";

function applyLanguage(language) {
  currentLanguage = language;
  document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = translations[language][key];
    if (value) {
      node.textContent = value;
    }
  });
  localStorage.setItem("portfolio-language", language);
}

languageToggle?.addEventListener("click", () => {
  applyLanguage(currentLanguage === "zh" ? "en" : "zh");
});

applyLanguage(currentLanguage);

const canvas = document.querySelector("#agent-canvas");
const ctx = canvas?.getContext("2d");

const nodes = Array.from({ length: 54 }, () => ({
  x: Math.random(),
  y: Math.random(),
  speed: 0.0015 + Math.random() * 0.0025,
  radius: 1.5 + Math.random() * 2.4,
  phase: Math.random() * Math.PI * 2,
}));

function resizeCanvas() {
  if (!canvas || !ctx) return;
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(canvas.clientWidth * ratio);
  canvas.height = Math.floor(canvas.clientHeight * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
}

function drawNetwork() {
  if (!canvas || !ctx) return;
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  ctx.clearRect(0, 0, width, height);

  nodes.forEach((node) => {
    node.phase += node.speed;
    const x = node.x * width + Math.sin(node.phase) * 20;
    const y = node.y * height + Math.cos(node.phase * 0.8) * 18;

    ctx.beginPath();
    ctx.arc(x, y, node.radius, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(241, 209, 138, 0.72)";
    ctx.fill();

    nodes.forEach((other) => {
      const ox = other.x * width + Math.sin(other.phase) * 20;
      const oy = other.y * height + Math.cos(other.phase * 0.8) * 18;
      const distance = Math.hypot(x - ox, y - oy);
      if (distance < 145) {
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(ox, oy);
        ctx.strokeStyle = `rgba(125, 211, 199, ${0.18 - distance / 900})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    });
  });

  requestAnimationFrame(drawNetwork);
}

resizeCanvas();
drawNetwork();
window.addEventListener("resize", resizeCanvas);
