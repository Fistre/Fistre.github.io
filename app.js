/* ==========================================================================
   Kai Wu — Academic Homepage Controller
   Localhost Cross-Links · Auto Avatar Detection · Bilingual Toggle
   ========================================================================== */

(() => {
  'use strict';

  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  /* Seamless localhost preview cross-link to SMF on :8082 */
  if (location.hostname === 'localhost' || location.hostname === '127.0.0.1') {
    const localSmf = `${location.protocol}//${location.hostname}:8082/`;
    $$('a[href*="fistre.github.io/source-motion-forcing"]').forEach((a) => {
      a.href = localSmf;
    });
  }

  /* Auto-reveal avatar image if assets/avatar.jpg is added later */
  const avatarImg = $('#avatar-img');
  const avatarEmpty = $('#avatar-empty');
  if (avatarImg) {
    avatarImg.addEventListener('load', () => {
      avatarImg.hidden = false;
      if (avatarEmpty) avatarEmpty.hidden = true;
    });
    avatarImg.addEventListener('error', () => {
      avatarImg.hidden = true;
      if (avatarEmpty) avatarEmpty.hidden = false;
    });
    if (avatarImg.complete && avatarImg.naturalWidth > 0) {
      avatarImg.hidden = false;
      if (avatarEmpty) avatarEmpty.hidden = true;
    }
  }

  /* One-click email copy */
  let copyTimer = null;
  const copyBtn = $('#copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.dataset.email;
      try {
        await navigator.clipboard.writeText(email);
        copyBtn.textContent = lang === 'zh' ? '已复制' : 'copied';
        clearTimeout(copyTimer);
        copyTimer = setTimeout(() => {
          copyBtn.textContent = COPY[lang].copy_btn;
        }, 1600);
      } catch (_) {
        window.location.href = `mailto:${email}`;
      }
    });
  }

  /* Bilingual EN / 中文 Toggle */
  const COPY = {
    en: {
      nav_home: 'Homepage',
      nav_about: 'About Me',
      nav_news: 'News',
      nav_work: 'Selected Work',
      nav_honors: 'Honors and Awards',
      nav_edu: 'Education',
      name: 'Kai Wu',
      name_cn: '吴锴',
      sidebar_affil: 'Tsinghua University',
      sidebar_bio: 'M.S. student at Tsinghua University. Focusing on Causal Video Generation, Visual World Models, and Visual RL.',
      location: 'Shenzhen, Guangdong, China',
      copy_btn: 'copy',
      about_p1: 'Hi! I am a second-year M.S. student in Computer Technology at <strong>Tsinghua University</strong>, advised by <strong>Prof. Chun Yuan</strong>. Previously, I received my B.S. in Mathematics, Physics &amp; Basic Sciences from <strong>Weiyang College, Tsinghua University</strong>.',
      about_p2: 'My research interests include <strong>Causal Video Generation</strong>, <strong>Visual World Models</strong>, and <strong>Visual Reinforcement Learning</strong>. I am particularly interested in understanding how generative video models encode physical motion inside their hidden states and how visual world models enable imagination-based planning.',
      about_p3: 'I am currently seeking <strong>research internship opportunities (6+ months)</strong> in video generation, world models, or visual RL. Feel free to reach out via <a href="mailto:wu-k21@mails.tsinghua.edu.cn">email</a> if you are interested in collaboration or potential opportunities.',
      news_title: 'News',
      news_1: 'Released <a href="https://github.com/Fistre/dreamer4-pusht" target="_blank" rel="noopener">dreamer4-pusht</a> and <a href="https://github.com/Fistre/pusht-world-model" target="_blank" rel="noopener">pusht-world-model</a> — PushT visual world model, offline value-bootstrapped PPO, and long-horizon rollout distillation.',
      news_2: 'Preprint of <strong>Source Motion Forcing</strong> (sole first author) is now on <a href="https://arxiv.org/abs/2612.10325" target="_blank" rel="noopener">arXiv:2612.10325</a> (<a href="' + ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') ? `${location.protocol}//${location.hostname}:8082/` : 'https://fistre.github.io/source-motion-forcing/') + '">Project Page</a>).',
      news_3: 'Started my M.S. degree at <strong>Tsinghua University</strong> under Prof. Chun Yuan.',
      work_title: 'Selected Work & Projects',
      smf_venue: 'Sole First Author · arXiv:2612.10325 (Under Review)',
      smf_arxiv: 'arXiv',
      smf_pdf: 'PDF',
      smf_link: 'Project Page',
      smf_desc: 'Investigates how block-causal video diffusion models (Wan2.1-1.3B) store and route physical motion inside their KV cache. Proposes a lightweight training-only displacement objective on intermediate clean-history states that closes the cross-chunk credit-assignment gap and accelerates trajectory learning with zero inference overhead.',
      d4_venue: 'Independent Project',
      d4_link_rl: 'RL Code',
      d4_link_wm: 'Distillation Code',
      d4_link_weights: 'Weights',
      d4_desc: 'Trains an action-conditioned Flow Matching DiT world model in frozen VAE latent space on zero-demo offline trajectories and distills it to 1-step rollouts via DMD2. Fine-tuning short-horizon PPO (H=4–16) from an imitation-learning initialization inside the frozen world model—with zero online simulator interaction and window-boundary Value Bootstrapping + GAE—reaches 80% success (3× the imitation-learning starting point, outperforming offline CQL and no-bootstrap baselines). Further introduces gradient-capped clean-frame Flow Matching anchoring on a decoupled context encoder, outperforming SGF+ on 32- and 64-step open-loop autoregressive rollouts.',
      honors_title: 'Honors and Awards',
      h_noi20: '<strong>Silver Medal</strong>, 37th Chinese National Olympiad in Informatics (<strong>NOI 2020</strong>, Official Contestant Rank #76 / 256).',
      h_noi19: '<strong>Silver Medal</strong>, 36th Chinese National Olympiad in Informatics (<strong>NOI 2019</strong>, Official Contestant Rank #93 / 263).',
      h_sast: '<strong>Grand Prize</strong>, 5th Tsinghua SAST AI Challenge (Electronic Engineering Track).',
      h_schol: '<strong>Tsinghua Science &amp; Technology Innovation Scholarship</strong>, Tsinghua University.',
      edu_title: 'Education',
      edu_ms: 'M.S. in Computer Technology, <strong>Tsinghua University</strong>.',
      edu_bs: 'B.S. in Mathematics, Physics &amp; Basic Sciences, <strong>Weiyang College, Tsinghua University</strong> (GPA: 3.74 / 4.00).'
    },
    zh: {
      nav_home: '个人主页',
      nav_about: '关于我',
      nav_news: '动态',
      nav_work: '代表工作',
      nav_honors: '竞赛与荣誉',
      nav_edu: '教育背景',
      name: '吴锴',
      name_cn: 'Kai Wu',
      sidebar_affil: '清华大学',
      sidebar_bio: '清华大学硕士生，研究方向为因果视频生成、视觉世界模型与视觉强化学习。',
      location: '中国广东 · 深圳',
      copy_btn: '复制',
      about_p1: '你好！我是<strong>清华大学</strong>计算机技术专业硕士二年级学生，师从<strong>袁春教授</strong>。本科毕业于<strong>清华大学未央书院</strong>数理基础科学专业。',
      about_p2: '我的研究兴趣聚焦于<strong>因果视频生成</strong>、<strong>视觉世界模型</strong>与<strong>视觉强化学习</strong>，重点关注生成式视频模型如何在隐状态中表征物理运动，以及如何基于视觉世界模型高效做闭环策略优化。',
      about_p3: '目前正在寻找视频生成、世界模型或视觉强化学习方向的<strong>研究实习机会（可实习 6 个月以上）</strong>，欢迎通过<a href="mailto:wu-k21@mails.tsinghua.edu.cn">邮件</a>联系交流。',
      news_title: '近期动态',
      news_1: '开源了 <a href="https://github.com/Fistre/dreamer4-pusht" target="_blank" rel="noopener">dreamer4-pusht</a> 与 <a href="https://github.com/Fistre/pusht-world-model" target="_blank" rel="noopener">pusht-world-model</a> — PushT 视觉世界模型、离线 PPO 与长程自回归蒸馏代码库。',
      news_2: '独立一作论文 <strong>Source Motion Forcing (SMF)</strong> 预印本已上线 <a href="https://arxiv.org/abs/2612.10325" target="_blank" rel="noopener">arXiv:2612.10325</a>（<a href="' + ((location.hostname === 'localhost' || location.hostname === '127.0.0.1') ? `${location.protocol}//${location.hostname}:8082/` : 'https://fistre.github.io/source-motion-forcing/') + '">项目主页</a>）。',
      news_3: '进入<strong>清华大学</strong>攻读硕士学位（指导教师：袁春教授）。',
      work_title: '代表研究与项目',
      smf_venue: '独立第一作者 · arXiv:2612.10325（在审）',
      smf_arxiv: 'arXiv',
      smf_pdf: '论文 PDF',
      smf_link: '项目主页',
      smf_desc: '分析自回归视频生成模型（Wan2.1-1.3B）如何在 KV Cache 中存储和传递物理运动；提出只在训练时使用的位移监督方法（SMF），给历史帧提供直接的运动监督，明显加快轨迹学习，推理时无额外开销。',
      d4_venue: '独立开源项目',
      d4_link_rl: '离线 RL 代码',
      d4_link_wm: '长程蒸馏代码',
      d4_link_weights: '模型权重',
      d4_desc: '基于无人工演示采集的 PushT 离线数据，在冻结的 VAE 隐空间中以 Flow Matching 训练动作条件 DiT 世界模型，并用 DMD2 蒸馏为单步模型；训练全程不与真实环境交互，从纯模仿学习权重出发，在冻结单步世界模型中结合末端 Value Bootstrapping 与 GAE 微调短步长 PPO（4–16 步），独立测试成功率达 80%（达模仿学习起点的三倍，明显优于离线 CQL 与无 Bootstrap 基线）；进一步在解耦上下文编码器上加入梯度比例受限的干净帧 Flow Matching 锚定，在 32 步与 64 步长程开环自回归外推中均优于 SGF+。',
      honors_title: '竞赛与荣誉',
      h_noi20: '<strong>全国信息学奥林匹克竞赛银牌</strong>（<strong>NOI 2020</strong>，正式选手排名 76 / 256）。',
      h_noi19: '<strong>全国信息学奥林匹克竞赛银牌</strong>（<strong>NOI 2019</strong>，正式选手排名 93 / 263）。',
      h_sast: '<strong>特等奖</strong>，清华大学科协第五届人工智能挑战赛（电子系赛道）。',
      h_schol: '<strong>清华大学科技创新奖学金</strong>。',
      edu_title: '教育背景',
      edu_ms: '计算机技术硕士，<strong>清华大学</strong>。',
      edu_bs: '数理基础科学本科，<strong>清华大学未央书院</strong>（GPA 3.74 / 4.00）。'
    }
  };

  let lang = 'en';
  const langBtn = $('#lang-btn');
  function applyLang(next) {
    lang = next;
    document.documentElement.lang = lang === 'zh' ? 'zh-CN' : 'en';
    const d = COPY[lang];
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (d[k] !== undefined) el.innerHTML = d[k];
    });
    langBtn.textContent = lang === 'en' ? '中文' : 'EN';
  }
  if (langBtn) {
    langBtn.addEventListener('click', () => applyLang(lang === 'en' ? 'zh' : 'en'));
  }
})();
