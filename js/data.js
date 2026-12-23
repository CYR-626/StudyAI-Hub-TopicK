/**
 * StudyAI Hub 智学领航（主题 K：AI 大模型介绍）— 本地结构化数据集
 * 说明：挂载于 window.STUDY_AI_DATA，彻底规避双击打开 index.html (file:// 协议) 的 fetch CORS 报错。
 * 所有主流大模型网址与技术科普均经官方渠道核验。
 */

window.STUDY_AI_DATA = {
  // 1. AI 大模型核心原理科普卡片（4 大核心机制）
  llmPrinciples: [
    {
      id: "token",
      badge: "原理 01 · 输入切分",
      title: "分词与 Token（不是按“字”读）",
      summary: "大模型会把你的中文、英文和代码切分成名为 Token 的最小语义块，再映射成数字向量进行计算。",
      analogy: "类比：就像人读英语不是逐字母拼读，而是按词根和常见词组理解；中文约 1~2 个字对应 1 个 Token，英文约 1 个常用词对应 1 个 Token。",
      myth: "常见误区纠偏：对话太长后模型“忘事”，本质是超出上下文窗口（Context Window）上限，早期 Token 被截断，而非模型“变笨”。"
    },
    {
      id: "transformer",
      badge: "原理 02 · 核心架构",
      title: "Transformer 与自注意力（Attention）",
      summary: "自注意力机制让模型在处理当前词时，能动态计算它与前文所有词的相关权重，从而精准捕捉长距离语义关系。",
      analogy: "类比：做英语阅读理解时，看到代词 “it”，眼睛会自动扫回前文找它指代的名词并划重点，Attention 就是在数学上并行完成这一步。",
      myth: "常见误区纠偏：大模型不是把网页原文存进数据库去“搜索”，而是把知识压缩在海量神经网络权重参数里实时计算。"
    },
    {
      id: "reasoning",
      badge: "原理 03 · 能力演进",
      title: "预训练 → 指令对齐 → 深度推理（CoT）",
      summary: "现代大模型先在海量语料上“预训练”学规律，再经指令微调（SFT/RLHF）学会听懂人话，最新推理模型还通过强化学习掌握“先思考再作答”。",
      analogy: "类比：预训练像通读图书馆打基础，对齐微调像跟导师学答题规范，深度推理（如 DeepSeek 深度思考）像考试时先在草稿纸打草稿再写最终答案。",
      myth: "常见误区纠偏：不是所有问题都要开“深度思考”；简单翻译、润色用通用快模型更快，高数证明与算法排错才适合开推理模式。"
    },
    {
      id: "hallucination",
      badge: "原理 04 · 生成边界",
      title: "概率续写与 AI 幻觉（Hallucination）",
      summary: "大模型的本质是“根据上文预测下一个最可能出现的 Token”，因此它在知识盲区会顺着流畅语感“编造看似合理的错误”。",
      analogy: "类比：就像一位口才极好但没背过某篇论文的同学，被追问参考文献时可能会按常见格式现场拼出一个并不存在的标题。",
      myth: "常见误区纠偏：写论文、查法规或做实验数据时，绝不能直接复制模型生成的文献与统计数字，必须回到原文或开启联网检索核验。"
    }
  ],

  // 2. 场景选型速配器数据
  modelMatcher: [
    {
      id: "math-code",
      label: "高数推导 / 算法排错",
      recommend: "DeepSeek（开启深度思考）+ 通义灵码",
      reason: "DeepSeek 的思维链（CoT）能把每一步推导与边界条件摊开展示，配合通义灵码在 IDE 内定位报错栈，非常适合理工与计科课程。",
      tip: "技巧：明确要求“先给思路与复杂度分析，不要直接贴整段代码”，避免抄完看不懂。"
    },
    {
      id: "long-pdf",
      label: "一次精读多篇英文论文 / 课件",
      recommend: "Kimi 智能助手 + 秘塔 AI 搜索",
      reason: "Kimi 擅长超长上下文与多份 PDF 课件/论文对比提炼；秘塔 AI 搜索提供无广告学术模式并附带可点击来源链接。",
      tip: "技巧：上传论文后要求“每条结论标注对应原文小节号，未提及的直接写未说明”。"
    },
    {
      id: "all-round",
      label: "中文写作 / 课程报告 / 代码综合",
      recommend: "通义千问（Qwen）+ WPS AI",
      reason: "通义千问在中文语境理解、多模态文档解析和开源生态上表现均衡，配合 WPS AI 可高效完成文档排版与表格公式编写。",
      tip: "技巧：用 RTCO 法则（角色+任务+约束+输出格式）给出结构化大纲要求，再人工精修。"
    },
    {
      id: "daily-voice",
      label: "英语口语陪练 / 概念通俗科普",
      recommend: "豆包 AI + Google Gemini",
      reason: "豆包语音交互响应快、生活化类比接地气；Gemini 原生多模态擅长直接读懂板书公式截图和图表。",
      tip: "技巧：让豆包扮演四六级或面试考官，限定“每次只问 1 个问题并先给语法点评”。"
    }
  ],

  // 3. 主流 AI 大模型全景对比表（突出图片 K 点名的 DeepSeek、通义千问、Kimi 等）
  flagshipCompare: [
    {
      name: "DeepSeek 深度求索",
      maker: "深度求索（开源领先）",
      strength: "复杂逻辑推理、高数证明、算法代码与思维链展示",
      access: "国内直连 · 网页/App 免费",
      bestFor: "高数理工推导、算法题拆解、答辩深挖"
    },
    {
      name: "通义千问（Qwen）",
      maker: "阿里云（开源全系）",
      strength: "中文全能理解、长文档/多模态解析、代码与办公生态",
      access: "国内直连 · 网页/App 免费",
      bestFor: "中文写作润色、课程作业辅导、多端协同"
    },
    {
      name: "Kimi 智能助手",
      maker: "月之暗面",
      strength: "超长上下文处理、多份 PDF/文献速读与要点对比",
      access: "国内直连 · 网页/App 免费",
      bestFor: "英文论文精读、百页课件提纲、文献综述"
    },
    {
      name: "豆包 AI",
      maker: "字节跳动",
      strength: "响应极快、自然语音对话、通俗易懂的入门科普",
      access: "国内直连 · 网页/App 免费",
      bestFor: "英语口语陪练、日常概念速查、灵感头脑风暴"
    },
    {
      name: "腾讯元宝（混元）",
      maker: "腾讯",
      strength: "长程任务处理、视觉理解与微信生态权威资料检索",
      access: "国内直连 · 网页/App 免费",
      bestFor: "公众号深度资料查证、材料整理、数据分析"
    },
    {
      name: "智谱清言（GLM）",
      maker: "智谱 AI",
      strength: "文字/语音/图像/视频多模态与自主拆解任务 Agent",
      access: "国内直连 · 网页/App 免费",
      bestFor: "复杂任务编排、学术日报、多模态创作"
    },
    {
      name: "Google Gemini",
      maker: "Google",
      strength: "原生多模态（图文/视频/超长上下文）与前沿推理",
      access: "国际工具 · 免费/订阅",
      bestFor: "图表与板书识别、长代码仓库理解、科研推理"
    },
    {
      name: "ChatGPT（OpenAI）",
      maker: "OpenAI",
      strength: "综合对话、数学推理、Canvas 协同编辑与多工具生态",
      access: "国际工具 · 免费/订阅",
      bestFor: "综合写作润色、数据分析、跨学科问题求解"
    },
    {
      name: "Claude / Grok",
      maker: "Anthropic / xAI",
      strength: "Claude 擅长软件工程代码重构；Grok 擅长代码基准与实时动态",
      access: "国际工具 · 免费/订阅",
      bestFor: "大型代码库重构、代码审查、全球实时科技追踪"
    }
  ],

  // 4. 大学生精选 AI 大模型与工具网址库（18 款官方直达，前 3 位紧扣图片 K）
  aiTools: [
    {
      id: "deepseek",
      name: "DeepSeek 深度求索",
      icon: "assets/icons/tools/deepseek.png",
      short: "DS",
      category: "通用大模型",
      url: "https://chat.deepseek.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "国产开源大模型标杆，擅长深度逻辑推理、高数推导与算法代码分析，思维链展示透明直观。",
      tip: "开启“深度思考”后追问“请先给解题思路与边界条件，不要直接给最终代码”。",
      tags: ["深度推理", "数学代码", "国内直连"]
    },
    {
      id: "qwen",
      name: "通义千问（Qwen）",
      icon: "assets/icons/tools/qwen.png",
      short: "千问",
      category: "通用大模型",
      url: "https://tongyi.aliyun.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "阿里云自研全能中文大模型，兼顾长文处理、代码生成、多模态识图与音视频笔记转写。",
      tip: "写课程报告或学习笔记时，可先上传课件文档再按 RTCO 结构让它帮你梳理重难点。",
      tags: ["中文全能", "多模态", "国内直连"]
    },
    {
      id: "kimi",
      name: "Kimi 智能助手",
      icon: "assets/icons/tools/kimi.png",
      short: "KM",
      category: "论文长文",
      url: "https://www.kimi.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "主打超长上下文窗口，支持同时上传多份 PDF 课件或英文学术论文，快速提炼结构与差异。",
      tip: "上传论文后要求它标注“对应原文第几节/哪一页”，方便人工回溯防幻觉。",
      tags: ["超长上下文", "PDF精读", "国内直连"]
    },
    {
      id: "doubao",
      name: "豆包 AI",
      icon: "assets/icons/tools/doubao.png",
      short: "豆",
      category: "通用大模型",
      url: "https://www.doubao.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "响应速度快、语音交互自然，适合零基础同学做概念通俗类比、英语口语陪练与日常答疑。",
      tip: "练习英语口语或面试问答时，让它扮演考官逐轮追问并给出表达优化建议。",
      tags: ["语音陪练", "入门友好", "国内直连"]
    },
    {
      id: "metaso",
      name: "秘塔 AI 搜索",
      icon: "assets/icons/tools/metaso.png",
      short: "秘",
      category: "论文长文",
      url: "https://metaso.cn/",
      directCN: true,
      priceTag: "免费可用",
      desc: "无广告 AI 搜索引擎，提供“学术”模式与脑图大纲，每条结论附带可点击的真实来源引用。",
      tip: "查专业资料或写文献综述前，先用学术模式定位原始文献，再回到原文核实。",
      tags: ["学术检索", "带引用源", "国内直连"]
    },
    {
      id: "lingma",
      name: "通义灵码",
      icon: "assets/icons/tools/lingma.png",
      short: "码",
      category: "编程开发",
      url: "https://lingma.aliyun.com/",
      directCN: true,
      priceTag: "个人免费",
      desc: "基于通义大模型的 IDE 编程插件，支持 VS Code / JetBrains，擅长代码解释、单测与报错定位。",
      tip: "遇到报错先选中异常栈让它解释根因，再自己动手修复，避免盲目一键替换。",
      tags: ["IDE插件", "报错定位", "国内直连"]
    },
    {
      id: "wps-ai",
      name: "WPS AI",
      icon: "assets/icons/tools/wps-ai.png",
      short: "WP",
      category: "演示创作",
      url: "https://ai.wps.cn/",
      directCN: true,
      priceTag: "基础免费",
      desc: "深度集成于 WPS 文字、表格与演示，适合实验报告排版、Excel 公式编写与答辩提纲整理。",
      tip: "AI 生成初稿后必须替换成小组真实数据与原创截图，避免千篇一律的模板话术。",
      tags: ["文档排版", "表格公式", "国内直连"]
    },
    {
      id: "gemini",
      name: "Google Gemini",
      icon: "assets/icons/tools/gemini.png",
      short: "Ge",
      category: "通用大模型",
      url: "https://gemini.google.com/",
      directCN: false,
      priceTag: "免费/订阅",
      desc: "原生多模态大模型，擅长图表理解、板书公式识别、长代码仓库分析与跨学科知识串联。",
      tip: "直接上传课堂板书或复杂架构图，让它用“高中生也能听懂的话”分步拆解。",
      tags: ["原生多模态", "代码推理", "国际工具"]
    },
    {
      id: "chatgpt",
      name: "ChatGPT",
      icon: "assets/icons/tools/chatgpt.png",
      short: "GP",
      category: "通用大模型",
      url: "https://chatgpt.com/",
      directCN: false,
      priceTag: "免费/订阅",
      desc: "综合能力均衡的通用对话大模型，支持数据分析、代码解释与结构化写作润色。",
      tip: "在提示词末尾加上“如果你不确定任何事实，请明确标注不确定”，显著降低幻觉。",
      tags: ["综合对话", "数据分析", "国际工具"]
    },
    {
      id: "claude",
      name: "Claude",
      icon: "assets/icons/tools/claude.png",
      short: "Cl",
      category: "编程开发",
      url: "https://claude.ai/",
      directCN: false,
      priceTag: "免费/订阅",
      desc: "代码工程审美与长文写作连贯度高，适合前端组件重构、技术文档打磨与代码审查。",
      tip: "让它按“可读性、边界条件、性能隐患”三维度审查你的作业代码并给出修改理由。",
      tags: ["代码审查", "长文润色", "国际工具"]
    },
    {
      id: "notebooklm",
      name: "NotebookLM",
      icon: "assets/icons/tools/notebooklm.png",
      short: "NB",
      category: "论文长文",
      url: "https://notebooklm.google.com/",
      directCN: false,
      priceTag: "免费可用",
      desc: "严格基于你上传的课件、教材与笔记作答，每条回答可一键跳回原文出处，极大抑制幻觉。",
      tip: "考前把整学期 PPT 打包导入同一个笔记本，生成高频考点自测题与知识图谱。",
      tags: ["基于原文", "考前复习", "国际工具"]
    },
    {
      id: "cursor",
      name: "Cursor",
      icon: "assets/icons/tools/cursor.png",
      short: "Cu",
      category: "编程开发",
      url: "https://www.cursor.com/",
      directCN: false,
      priceTag: "免费额度",
      desc: "AI 原生代码编辑器，支持跨文件上下文理解与局部重构，适合课程大作业快速原型迭代。",
      tip: "每次接受 Diff 改动前逐行阅读逻辑，确保答辩现场能自己解释每一行代码。",
      tags: ["跨文件重构", "AI编辑器", "国际工具"]
    },
    {
      id: "yuanbao",
      name: "腾讯元宝（混元）",
      icon: "assets/icons/tools/yuanbao.png",
      short: "元宝",
      category: "通用大模型",
      url: "https://yuanbao.tencent.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "腾讯全能 AI 助手，接入混元旗舰模型，支持长程任务、视觉理解与微信公众号生态深度检索。",
      tip: "查行业案例或中文科技动态时，善用其联网搜索能力直达一手深度文章。",
      tags: ["混元模型", "深度搜索", "国内直连"]
    },
    {
      id: "chatglm",
      name: "智谱清言（GLM）",
      icon: "assets/icons/tools/chatglm.png",
      short: "清言",
      category: "通用大模型",
      url: "https://chatglm.cn/",
      directCN: true,
      priceTag: "免费可用",
      desc: "国产 GLM 第一梯队大模型，集文字、语音、图像、视频实时交互与自主拆解任务 Agent 于一体。",
      tip: "面对多步骤课程调研任务，可调用其 Agent 模式拆解提纲并逐项验证。",
      tags: ["GLM智能体", "多模态", "国内直连"]
    },
    {
      id: "hailuo",
      name: "MiniMax 海螺 AI",
      icon: "assets/icons/tools/hailuo.png",
      short: "海螺",
      category: "演示创作",
      url: "https://hailuoai.video/",
      directCN: true,
      priceTag: "免费额度",
      desc: "国产第一梯队多模态创作平台，主打高画质文生视频、图生视频与自然 AI 语音合成。",
      tip: "制作项目宣传片或答辩开场动画时，先写清镜头景别与光线风格再生成。",
      tags: ["AI视频", "多模态创作", "国内直连"]
    },
    {
      id: "yiyan",
      name: "文心一言（ERNIE）",
      icon: "assets/icons/tools/yiyan.png",
      short: "文心",
      category: "通用大模型",
      url: "https://yiyan.baidu.com/",
      directCN: true,
      priceTag: "免费可用",
      desc: "百度知识增强大语言模型，依托中文百科与知识图谱，擅长中文公文写作、知识问答与图文创作。",
      tip: "撰写规范化的项目申报书或中文摘要时，可用来润色专业术语表达。",
      tags: ["知识增强", "中文写作", "国内直连"]
    },
    {
      id: "grok",
      name: "Grok（xAI）",
      icon: "assets/icons/tools/grok.png",
      short: "Gk",
      category: "通用大模型",
      url: "https://grok.com/",
      directCN: false,
      priceTag: "免费/订阅",
      desc: "xAI 前沿旗舰大模型，具备突出的代码推理能力与全网/X 平台实时动态检索优势。",
      tip: "追踪最新开源框架发布或国际前沿 AI 论文动态时，可配合实时检索快速摸底。",
      tags: ["前沿推理", "实时动态", "国际工具"]
    },
    {
      id: "perplexity",
      name: "Perplexity AI",
      icon: "assets/icons/tools/perplexity.png",
      short: "Px",
      category: "论文长文",
      url: "https://www.perplexity.ai/",
      directCN: false,
      priceTag: "免费/订阅",
      desc: "国际主流 AI 原生答案搜索引擎，自动汇总权威网页与学术资料并为每句话标注可点击引用源。",
      tip: "做英文技术调研或外文文献综述时，用它先定位原始论文与官方文档链接。",
      tags: ["AI搜索", "带引用源", "国际工具"]
    }
  ],

  // 5. 6 大应用场景实战案例（差提问 vs 高效提问）
  learningCases: [
    {
      id: "coding",
      subject: "编程与算法",
      tool: "DeepSeek / 通义灵码",
      title: "数据结构链表/二叉树排错与复杂度分析",
      badPrompt: "帮我写一个 C++ 二叉树前序遍历非递归代码，直接给我完整能跑的。",
      goodPrompt: "【角色】数据结构助教。【任务】我正在写 C++ 二叉树非递归前序遍历，目前遇到空指针崩溃（附关键 15 行代码）。【约束】不要直接给完整答案，请先指出我栈入栈/出栈顺序的逻辑漏洞，再用 3 节点小树带我手动推演一遍，最后总结时间与空间复杂度。",
      verify: "人工核验：自己手画栈状态变化表，并在本地编译器用空树、单节点树和斜树测试边界用例。"
    },
    {
      id: "math",
      subject: "高数与理工",
      tool: "DeepSeek / 通义千问",
      title: "二重积分交换积分次序与易错点拆解",
      badPrompt: "这道二重积分怎么做？直接告诉我最终数值答案。",
      goodPrompt: "【角色】高等数学辅导老师。【任务】请针对这道二重积分交换积分次序题，分三步讲解：① 如何根据原积分限画出区域 D 的草图边界；② 改为先 x 后 y 时上下限为什么这样切分；③ 出一道同类型变式题让我练习，先不要公布变式题答案。",
      verify: "人工核验：自己在草稿纸手绘积分区域交点，代入简单函数验证交换前后结果是否一致。"
    },
    {
      id: "paper",
      subject: "论文与长文",
      tool: "Kimi / 秘塔 AI",
      title: "英文学术论文三段式精读与防幻觉引用",
      badPrompt: "帮我总结这篇英文论文，顺便给我编 5 篇相关中文参考文献。",
      goodPrompt: "【角色】科研文献精读助手。【任务】仅基于我上传的这份 PDF，用中文整理：① 研究痛点；② 核心方法；③ 实验结论与局限性。【约束】每条结论必须注明对应原文的章节号或页码；严禁补充或编造原文之外的参考文献，未提及项直接标注“原文未说明”。",
      verify: "人工核验：按章节号回原文核对核心实验数据，参考文献统一通过知网/Google Scholar 核实 DOI。"
    },
    {
      id: "english",
      subject: "英语与写作",
      tool: "通义千问 / 豆包",
      title: "四六级与技术英语写作逐句诊断提升",
      badPrompt: "帮我把这段中文翻译成高级英文，越难越好。",
      goodPrompt: "【角色】高校英语写作批改老师。【任务】以下是我自己写的 150 词英语作文草稿，请保留我的核心观点，从“语法错误、中式表达、句式衔接”三方面逐句批注，并给出更自然地道（而非生僻堆砌）的修改建议与原因说明。",
      verify: "人工核验：通读修改理由并记录 3 个高频错点，下次写作主动复用新学句型。"
    },
    {
      id: "review",
      subject: "期末复习",
      tool: "Kimi / DeepSeek",
      title: "费曼学习法 5 轮考官追问式考前自测",
      badPrompt: "把操作系统内存管理这一章全给我总结一遍。",
      goodPrompt: "【角色】计科专业严格考官。【任务】围绕“操作系统分页与分段存储管理”，用费曼学习法对我进行 5 轮一对一追问。【约束】每次只问 1 个概念或场景题，等我回答后先指出我理解的漏洞，再进入下一题；最后输出一份我的薄弱点复盘清单。",
      verify: "人工核验：对照教材与老师划的期末重点，核查模型对页表、快表（TLB）等专有名词的严谨性。"
    },
    {
      id: "defense",
      subject: "项目答辩",
      tool: "通义千问 / WPS AI",
      title: "答辩逻辑梳理与模拟评委刁钻追问",
      badPrompt: "帮我写一份 5 分钟网页设计期末答辩演讲稿。",
      goodPrompt: "【角色】Web 前端课程答辩评委。【任务】这是我们小组网站的核心模块与两段原生 JS 代码亮点。请帮我：① 设计一份 5 分钟双人接力展示节奏表；② 模拟老师和同学最可能提出的 6 个技术与选题追问，并提示每个问题应该展示哪段代码或页面交互来回应。",
      verify: "人工核验：演练时掐表测试切换浏览器演示的流畅度，确保提到的每个技术点自己都能现场手改。"
    }
  ],

  // 6. 答辩现场高人气互动问答墙（初始 6 道大学生高频灵魂拷问）
  initialQA: [
    {
      id: "qa-1",
      tag: "模型选型",
      question: "DeepSeek、通义千问、Kimi 都是国产免费大模型，日常学习到底该怎么选？",
      answer: "记住一个极简口诀：复杂逻辑推导与算法排错优先用 DeepSeek（开深度思考）；一次性读多篇 PDF 课件或英文长论文优先用 Kimi（超长上下文）；中文全能写作、多模态识图与办公文档整合优先用通义千问（Qwen）。三者互补搭配效率最高。",
      votes: 18,
      author: "预置高频问题"
    },
    {
      id: "qa-2",
      tag: "原理科普",
      question: "为什么大模型有时候会一本正经地编造不存在的论文或名人名言（AI 幻觉）？",
      answer: "因为大模型的底层机制是“基于概率预测下一个最合理的 Token”，而不是去数据库里查标准答案。当遇到训练语料中稀缺或最新的冷门事实时，模型会顺着流畅语感拼接出看似可信的细节。解决办法：开启联网检索、上传原文资料限定范围，并人工核验关键数据与出处。",
      votes: 15,
      author: "预置高频问题"
    },
    {
      id: "qa-3",
      tag: "学术诚信",
      question: "大学生用 AI 辅助写代码或课程论文，怎样才不算抄袭、真正学到东西？",
      answer: "核心界限在于“让 AI 当助教，而不是当枪手”。善用本网站内置的“苏格拉底式 Prompt 组装器”：要求模型先给思路、挑错或出变式题，而不是直接吐出成品；并在作业或项目文档中透明披露 AI 辅助环节与人工核验过程。",
      votes: 14,
      author: "预置高频问题"
    },
    {
      id: "qa-4",
      tag: "原理科普",
      question: "经常听到的 Token 和上下文窗口（Context Window）到底是什么？",
      answer: "Token 是模型阅读和生成文本的最小切分单位（中文约 1~2 字 ≈ 1 Token，英文约 1 词 ≈ 1 Token）；上下文窗口相当于模型的“短期工作记忆容量”。你可以在本页上方的【Token 实时体验器】里输入任意一句话，立刻看到切分效果与容量占比。",
      votes: 11,
      author: "预置高频问题"
    },
    {
      id: "qa-5",
      tag: "前端技术",
      question: "你们这个网站为什么没用 Vue/React，而是纯原生 HTML+CSS+JS？教室断网图表会白屏吗？",
      answer: "课程重点是夯实原生 HTML5/CSS3/ES6+ 基础，零构建依赖可以双击 index.html 直接运行（还通过 js/data.js 规避了 file:// 下的 fetch CORS 报错）。同时我们在 dashboard.js 里做了断网检测：一旦 ECharts CDN 加载失败，会自动无缝降级为手写的原生 HTML5 Canvas 图表，控制台 0 报错！",
      votes: 10,
      author: "技术答辩必考"
    },
    {
      id: "qa-6",
      tag: "使用技巧",
      question: "为什么同样的模型，别人问出的回答很惊艳，我问出来的却很敷衍？",
      answer: "差别在于提示词（Prompt）的信息密度！把模糊的一句话升级为 RTCO 结构：Role（指定专业角色）+ Task（说清具体任务与背景）+ Constraints（限制长度/禁止直接给答案/标注不确定项）+ Output（指定表格/分步/对比格式），回答质量会立刻提升一个档次。",
      votes: 9,
      author: "预置高频问题"
    }
  ],

  // 7. 权威信息与参考来源（紧扣大模型主题与学术规范）
  references: [
    {
      org: "DeepSeek 官方文档与对话平台",
      doc: "DeepSeek 模型定位与推理能力说明",
      summary: "提供深度思考（Reasoning）与通用对话模式，适合高校理工科推导与代码分析。",
      url: "https://chat.deepseek.com/"
    },
    {
      org: "阿里云通义千问（Qwen）",
      doc: "通义千问官方门户与开源生态介绍",
      summary: "面向中文全场景、长文档解析、代码生成与多模态理解的国产主流大模型。",
      url: "https://tongyi.aliyun.com/"
    },
    {
      org: "月之暗面 Kimi 智能助手",
      doc: "Kimi 长上下文阅读与学术助手说明",
      summary: "支持超长文本与多文件上传解析，广泛用于高校论文速读与课件整理。",
      url: "https://www.kimi.com/"
    },
    {
      org: "联合国教科文组织（UNESCO）",
      doc: "《教育与研究领域生成式人工智能指南》",
      summary: "强调以人为本、学术透明与批判性核验：AI 应作为启发思考的辅助工具，而非替代学生独立思考。",
      url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research"
    }
  ]
};
