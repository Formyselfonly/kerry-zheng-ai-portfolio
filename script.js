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
    "projects.subtitle":
      "精选四个可公开查看的开源项目，涵盖多 Agent 策略监控、AI 安全风控、Agent 架构范式与 AIGC 视觉流水线。",
    "projects.viewProject": "查看项目 ↗",
    "projects.liveDemo": "在线展示 ↗",
    "projects.investTag": "01 · 行情监控与多 Agent",
    "projects.investBody":
      "基于 Python Asyncio 的多标的均线监控与投资提醒系统，规则引擎触发精准信号，并可选接入 TradingAgents 多 Agent 深度研报分析。",
    "projects.investPoint1":
      "多周期策略引擎：支持 4H / 1D / 1W 周期下的 6 线均线密集与 200MA 触及预警，内置防抖与冷却机制。",
    "projects.investPoint2":
      "混合实时数据源：结合 WebSocket 实时流与美股、ETF、黄金历史 K 线轮询，支持 YAML 动态配置监控池。",
    "projects.investPoint3":
      "Telegram 闭环交互：支持命令即时查状态与触及推送，并可联动 TradingAgents 自动生成 HTML 深度解读报告。",
    "projects.guardTag": "02 · AI 风控与安全助手",
    "projects.guardBody":
      "面向求职与日常沟通场景的轻量级 AI 安全风控 Telegram Bot，基于知识库与结构化 Prompt 快速识别高风险链接、面试话术与诈骗套路。",
    "projects.guardPoint1":
      "链接与页面安全检测：分析可疑域名特征、钓鱼文案与品牌一致性，输出 0–100 风险评分与判定依据。",
    "projects.guardPoint2":
      "聊天与面试风险识别：识别招聘沟通中的诱导话术、虚假背书与高危操作指令，给出可执行的防骗建议。",
    "projects.guardPoint3":
      "轻量双语体验：支持中英文双语交互与社区黑名单举报，无重型依赖，响应迅速且易于扩展。",
    "projects.agentCoreTag": "03 · Agent 架构设计模式",
    "projects.agentCoreBody":
      "系统梳理并实现八种主流 AI Agent 设计模式的开源工程实践，提供可直接复用的 Prompt 模板、执行循环与工具集成思路。",
    "projects.agentCorePoint1":
      "覆盖核心范式：涵盖 TAO 循环、REA 推理评估、Plan-and-Execute、分层多 Agent 与规则反射等经典模式。",
    "projects.agentCorePoint2":
      "记忆与工具增强：包含向量记忆增强（Memory-Augmented）与 Toolformer 风格工具调用设计，便于架构选型对照。",
    "projects.agentCorePoint3":
      "框架无关易集成：定义清晰的输入输出协议与调用示例，可平滑接入 LangChain、OpenAI SDK 或自研 Python Agent。",
    "projects.portraitTag": "04 · AIGC 视觉生成流水线",
    "projects.portraitBody":
      "基于 LivePortrait 与 DeepFace 构建的自动化人脸驱动与身份置信度校验流水线，端到端完成从单张人像到动态视频生成与一致性评估。",
    "projects.portraitPoint1":
      "端到端生成管线：利用 LivePortrait 隐式关键点与运动迁移（stitching & retargeting），自动生成 512×512+ 人脸驱动视频。",
    "projects.portraitPoint2":
      "身份一致性量化：集成 DeepFace（ArcFace）对输出视频随机抽帧比对，自动生成可量化的身份匹配置信度报告。",
    "projects.portraitPoint3":
      "工程化依赖隔离：采用 uv 隔离 PyTorch 与 TensorFlow 环境冲突，并配套轻量 Web Studio 界面用于上传与驱动演示。",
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
    "projects.subtitle":
      "Four public open-source projects spanning multi-agent market monitoring, AI safety screening, agent architecture patterns, and AIGC video pipelines.",
    "projects.viewProject": "View Project ↗",
    "projects.liveDemo": "Live Demo ↗",
    "projects.investTag": "01 · Market Monitor & Multi-Agent",
    "projects.investBody":
      "A Python Asyncio moving-average monitor and alert system combining deterministic signal rules with optional TradingAgents multi-agent LLM reports.",
    "projects.investPoint1":
      "Multi-timeframe engine: detects 6-line MA cluster density and 200MA touches across 4H / 1D / 1W bars with cooldown and debounce controls.",
    "projects.investPoint2":
      "Hybrid market feeds: streams real-time WebSocket data alongside US equities, ETF, and gold bars with YAML-driven watchlist config.",
    "projects.investPoint3":
      "Telegram workflow: supports instant /status queries, touch alerts, and optional TradingAgents HTML deep-dive reports.",
    "projects.guardTag": "02 · AI Risk & Safety Assistant",
    "projects.guardBody":
      "A lightweight AI safety Telegram bot for job seekers and daily messaging, using a knowledge base and structured prompts to flag risky links and scam patterns.",
    "projects.guardPoint1":
      "Link & page inspection: evaluates suspicious domains, phishing wording, and brand consistency with a 0–100 risk score and rationale.",
    "projects.guardPoint2":
      "Chat & interview screening: spots manipulative tactics, fake authority, and risky requests with actionable safety advice.",
    "projects.guardPoint3":
      "Lightweight bilingual UX: supports English and Chinese workflows plus community blacklist reporting with fast, low-overhead deployment.",
    "projects.agentCoreTag": "03 · Agent Design Patterns",
    "projects.agentCoreBody":
      "An open-source engineering reference implementing eight mainstream AI Agent design patterns with reusable prompt templates, loops, and tool integrations.",
    "projects.agentCorePoint1":
      "Core paradigms covered: TAO loop, REA reasoning-assessment, Plan-and-Execute, hierarchical multi-agent, and reflexive agents.",
    "projects.agentCorePoint2":
      "Memory & tool patterns: includes vector memory-augmented and Toolformer-style tool-using templates for side-by-side comparison.",
    "projects.agentCorePoint3":
      "Framework-agnostic design: clean I/O protocols and examples ready for LangChain, OpenAI Agent SDK, or custom Python agents.",
    "projects.portraitTag": "04 · AIGC Video Pipeline",
    "projects.portraitBody":
      "An automated portrait animation and identity-confidence pipeline built on LivePortrait and DeepFace, from single source portrait to verified driving video.",
    "projects.portraitPoint1":
      "End-to-end generation: drives 512×512+ portrait videos using LivePortrait implicit keypoints, motion transfer, and stitching/retargeting.",
    "projects.portraitPoint2":
      "Quantified identity checks: samples generated frames with DeepFace (ArcFace) to produce repeatable match-confidence reports.",
    "projects.portraitPoint3":
      "Clean engineering setup: isolates PyTorch and TensorFlow dependencies via uv, paired with a lightweight Web Studio demo UI.",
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
