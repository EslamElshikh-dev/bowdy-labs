import { automaticArticles } from "./riyadh-tech-news.mjs";
import { riyadhContractorsArticle } from "./riyadh-tech-contractors.mjs";
import { saudiFreelancersArticle } from "./riyadh-tech-freelancers.mjs";
// News event dates belong to the original announcements; publication dates belong to this magazine.
export const magazine = {
  name: "مجلة رياض التقنية",
  path: "/riyadh-tech/",
  description: "أخبار الذكاء الاصطناعي وتطورات النماذج والأدوات، مع شروحات عربية وتطبيقات عملية للأعمال. مجلة رياض التقنية من باودي لابز، بمصادر واضحة وقراءة تتجاوز العناوين.",
  published: "2026-10-17T08:30:00+03:00",
  editor: "هيئة تحرير مجلة رياض التقنية",
  categories: [
    { id: "all", label: "كل المحتوى" },
    { id: "news", label: "أخبار الذكاء الاصطناعي" },
    { id: "explainers", label: "نفهم التقنية" },
    { id: "tools", label: "نماذج وأدوات" },
    { id: "business", label: "الذكاء في الأعمال" },
  ],
};

export const editorialArticles = [
  saudiFreelancersArticle,
  riyadhContractorsArticle,
  {
    slug: "gemini-4-argon-real-world-work",
    title: "Gemini 4 Argon: خطوة جديدة نحو المهام المعقدة",
    excerpt: "Google توسّع إتاحة نموذجها للبرمجة والبحث وسير العمل متعدد الخطوات. ما الذي يستحق الانتباه؟",
    category: "news", categoryLabel: "أخبار الذكاء الاصطناعي", kind: "news",
    tag: "Google DeepMind", art: "argon", visual: "GEMINI", label: "FRONTIER INTELLIGENCE",
    eventDate: "2026-10-13", featured: true,
    sources: [{ name: "إعلان Google الرسمي عن Gemini 4 Argon", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/introducing-gemini-4-argon/", date: "2026-10-13" }],
    takeaway: "اختبر النموذج على مهمة حقيقية من عملك؛ ترتيب الاختبارات العامة وحده لا يحسم الاختيار.",
    sections: [
      { title: "ما الذي أعلنت عنه Google؟", paragraphs: ["أعلنت Google في 13 أكتوبر 2026 توسيع إتاحة Gemini 4 Argon للمطورين والمؤسسات عبر واجهاتها، وللمشتركين المؤهلين في بعض منتجاتها. يركز الإعلان على المهام المعقدة التي تتطلب عدة خطوات، ومنها البرمجة والبحث والعمل المهني."] },
      { title: "لماذا يهم هذا التطور؟", paragraphs: ["يعرض الإعلان أمثلة على إعادة تنظيم الشيفرة وتحسين أدوات التطوير. هذه أمثلة ونتائج توردها Google؛ وليست اختبارًا مستقلًا أجرته المجلة، ولا تعني أن النتيجة نفسها ستتكرر في كل مشروع."] },
      { title: "قراءة المجلة", paragraphs: ["نقترح تجربة مهمة محدودة، مثل مراجعة جزء من مستودع أو تحليل مستندات اختبار، ثم قياس صحة الناتج والوقت والمراجعات المطلوبة. تحقّق من الإتاحة وشروط معالجة البيانات في المنتج المختار قبل استخدام ملفات العمل."] },
    ],
  },
  {
    slug: "gpt-6-intelligent-ui",
    title: "GPT-6 والواجهات التفاعلية: الإجابة تأخذ شكلًا جديدًا",
    excerpt: "من النص إلى الرسوم والعناصر التفاعلية: قراءة في إعلان OpenAI عن Intelligent UI داخل ChatGPT.",
    category: "news", categoryLabel: "أخبار الذكاء الاصطناعي", kind: "news",
    tag: "OpenAI", art: "interface", visual: "GPT-6", label: "INTELLIGENT UI",
    eventDate: "2026-10-07",
    sources: [{ name: "إعلان OpenAI: GPT-6 and Intelligent UI for everyone", url: "https://openai.com/index/gpt-6-for-everyone/", date: "2026-10-07" }],
    takeaway: "التفاعل يساعد على الفهم، لكن قيمة الإجابة تظل مرتبطة بصحة بياناتها ووضوح افتراضاتها.",
    sections: [
      { title: "ما الجديد في الإعلان؟", paragraphs: ["أعلنت OpenAI في 7 أكتوبر 2026 عن توسيع وصول GPT-6 في ChatGPT وتقديم Intelligent UI. تتيح القدرة دمج النصوص والرسوم والعناصر التفاعلية في الإجابة بحسب طبيعة السؤال، بدل الاعتماد على صيغة واحدة لكل المهام."] },
      { title: "كيف تتغير تجربة الاستخدام؟", paragraphs: ["تشمل الأمثلة الرسمية المقارنات المرئية وأدوات الحساب والتجارب التعليمية. الفكرة أن يختار النظام طريقة عرض تساعد المستخدم على استكشاف المعلومة أو تعديل مدخلاتها. تفاصيل الإتاحة والتدرج في الطرح تُراجع في الإعلان والمنتج."] },
      { title: "قراءة المجلة", paragraphs: ["عند تجربة واجهة مولدة، راجع وحدات القياس ومصدر الأرقام وما يحدث عند تغيير المدخلات. قد تكون الأداة سهلة وجذابة، لكن تجربة قصيرة بقيم معروفة تساعدك على اكتشاف الافتراضات الخاطئة قبل الاعتماد عليها."] },
    ],
  },
  {
    slug: "claude-haiku-5-5-efficient-models",
    title: "Claude Haiku 5.5: النماذج الصغيرة في قلب العمل اليومي",
    excerpt: "Anthropic تستهدف المهام السريعة والمتكررة بنموذج صغير؛ قراءة في استخداماته ومعايير تجربته.",
    category: "news", categoryLabel: "أخبار الذكاء الاصطناعي", kind: "news",
    tag: "Anthropic", art: "haiku", visual: "HAIKU", label: "SMALL MODEL · BIG WORK",
    eventDate: "2026-10-07",
    sources: [{ name: "صفحة Anthropic الرسمية لإطلاق Claude Haiku 5.5", url: "https://www.anthropic.com/claude-haiku-5-5", date: "2026-10-07" }],
    takeaway: "للمهام المتكررة، قِس تكلفة النتيجة المقبولة وزمنها، مع وقت المراجعة وإعادة المحاولة.",
    sections: [
      { title: "ما الذي أطلقته Anthropic؟", paragraphs: ["قدمت Anthropic في 7 أكتوبر 2026 نموذج Claude Haiku 5.5 للمهام الكثيفة والحساسة للوقت والتكلفة. وتذكر التلخيص والتصنيف واستعلامات البيانات وخدمة العملاء ضمن الاستخدامات المقصودة."] },
      { title: "ما الذي نعرفه عن الأداء؟", paragraphs: ["تنشر الشركة نتائج تقييمات وتصف تحسينات في السرعة والكلفة مقارنة بإصدار سابق. هذه بيانات الجهة المطورة، وتبقى جودة المهمة باللغة العربية ودقة استدعاء الأدوات بحاجة إلى اختبار يناسب بيئة المستخدم."] },
      { title: "قراءة المجلة", paragraphs: ["ابدأ بعينة من طلباتك المتكررة، واحسب عدد النتائج التي يقبلها فريقك من أول محاولة. أضف وقت التصحيح والمراجعة إلى الحساب؛ انخفاض تكلفة الطلب لا يضمن وحده انخفاض تكلفة إنجاز العمل."] },
    ],
  },
  {
    slug: "openai-agents-api-managed-agents",
    title: "Agents API: البنية المدارة تدخل سباق وكلاء الذكاء الاصطناعي",
    excerpt: "واجهة من OpenAI لإدارة جلسات الوكلاء وأدواتهم وبيئات عملهم. قراءة في ما تضيفه للمطورين وفرق المنتجات.",
    category: "news", categoryLabel: "أخبار الذكاء الاصطناعي", kind: "news",
    tag: "للمطورين", art: "agents", visual: "AGENTS", label: "TOOLS. CONTEXT. ACTION.",
    eventDate: "2026-09-10",
    sources: [{ name: "إعلان OpenAI الرسمي عن Agents API", url: "https://openai.com/index/introducing-the-agents-api/", date: "2026-09-10" }],
    takeaway: "البنية المدارة تقلل أعمال التشغيل، بينما تظل مهمة الوكيل وصلاحياته ومعايير نجاحه مسؤولية فريق المنتج.",
    sections: [
      { title: "ما الذي يقدمه الإعلان؟", paragraphs: ["أعلنت OpenAI في 10 سبتمبر 2026 النسخة التجريبية العامة من Agents API. تجمع الخدمة بنية تشغيل الوكلاء المستمدة من Codex، مع إدارة السياق والأدوات والجلسات الممتدة ومرونة اختيار بيئة التنفيذ."] },
      { title: "ماذا يعني ذلك للمطور؟", paragraphs: ["بدل بناء كل طبقات التنسيق والتشغيل، يمكن للفريق التركيز على أدواته ومعرفته وتدفقات منتجه. يوضح الإعلان دعم البيئات المدارة وخيارات أخرى، مع ضرورة مراجعة الوثائق الحالية وحدود النسخة التجريبية."] },
      { title: "قراءة المجلة", paragraphs: ["قبل ربط الوكيل بنظام فعلي، حدد عمليات القراءة والكتابة المسموحة، وآلية التراجع، والمهام التي تتطلب مراجعة بشرية. تجربة محدودة على بيانات اختبار تكشف ما إذا كانت البنية تلائم احتياجاتك التشغيلية."] },
    ],
  },
  {
    slug: "rag-explained-for-arabic-teams",
    title: "ما هو RAG؟ كيف يجيب الذكاء الاصطناعي من مستنداتك؟",
    excerpt: "شرح مبسط للاسترجاع المعزز بالتوليد، من السؤال إلى المصدر، وما الذي تحتاج إلى اختباره في المحتوى العربي.",
    category: "explainers", categoryLabel: "نفهم التقنية", kind: "guide",
    tag: "دليل مبسط", art: "knowledge", visual: "RAG", label: "FROM DOCUMENTS TO ANSWERS",
    sources: [{ name: "الورقة البحثية الأصلية: Retrieval-Augmented Generation", url: "https://arxiv.org/abs/2005.11401" }],
    takeaway: "نجاح RAG يبدأ بوصول النظام إلى المقطع الصحيح، ثم تقديم إجابة تستند إليه ويمكن مراجعتها.",
    sections: [
      { title: "الفكرة في جملة", paragraphs: ["الاسترجاع المعزز بالتوليد، أو RAG، يجمع البحث في مصدر معرفة مع توليد الإجابة. يسترجع النظام مقاطع مرتبطة بالسؤال، ثم يتيحها للنموذج كي يستخدمها في صياغة رده. وثقت الورقة الأصلية هذا الدمج بين المعرفة المخزنة في النموذج ومصدر خارجي قابل للاسترجاع."] },
      { title: "مثال من بيئة العمل", paragraphs: ["تخيل أن موظفًا يسأل عن إجراء إجازة وفق سياسة شركته. في التصميم المقترح، يبحث النظام أولًا في نسخة السياسة المعتمدة، ثم يعرض ملخصًا وإحالة إلى الفقرة. يستطيع الموظف مراجعة النص الأصلي بدل الاكتفاء بإجابة بلا مرجع. هذا مثال توضيحي، وليس وصفًا لنظام اختبرته المجلة."] },
      { title: "ما الذي نختبره في العربية؟", list: ["هل يصل البحث إلى الفقرة الصحيحة عند اختلاف صيغة السؤال أو كتابة المصطلح بالإنجليزية؟", "هل يقرأ النظام ملفات PDF العربية والجداول بترتيب صحيح؟", "هل يميز النسخة المعتمدة من النسخ القديمة؟", "هل يمتنع عن الجزم عندما لا يجد ما يكفي للإجابة؟"] },
      { title: "قبل الإطلاق", paragraphs: ["نقترح البدء بمجموعة وثائق صغيرة وأسئلة يراجع أصحاب الاختصاص إجاباتها. اختبر الاسترجاع وجودة الرد منفصلين: قد يصوغ النموذج إجابة جيدة من مقطع غير مناسب. واضبط وصول المستخدم إلى الوثائق قبل إرسال المحتوى للنموذج؛ وجود مصدر خارجي وحده لا يضمن الخصوصية أو صحة الإجابة."] },
    ],
  },
  {
    slug: "ai-agent-vs-workflow",
    title: "وكيل ذكي أم أتمتة؟ اختَر مستوى الاستقلال المناسب",
    excerpt: "ليس كل سير عمل بحاجة إلى وكيل مستقل. دليل لفهم الفرق وتحديد أين تضيف حرية القرار قيمة فعلية.",
    category: "explainers", categoryLabel: "نفهم التقنية", kind: "guide",
    tag: "وكلاء الذكاء الاصطناعي", art: "agents", visual: "AGENT", label: "THE RIGHT LEVEL OF AUTONOMY",
    sources: [{ name: "Anthropic Engineering: Building effective agents", url: "https://www.anthropic.com/engineering/building-effective-agents", date: "2024-12-19" }],
    takeaway: "امنح النظام حرية قرار عندما تتطلبها المهمة، وحدد نقطة واضحة يرجع عندها إلى الإنسان.",
    sections: [
      { title: "الفرق الأساسي", paragraphs: ["تميز Anthropic في مرجعها الهندسي بين سير العمل ذي الخطوات المحددة برمجيًا، والوكيل الذي يقرر ديناميكيًا مساره وأدواته. وتوصي بالبدء بأبسط حل يلبي الحاجة، لأن زيادة الاستقلال قد ترفع الوقت والتكلفة. نستخدم هنا التمييز المفاهيمي؛ تفاصيل الأدوات في المرجع الأقدم ليست قائمة توصيات حالية."] },
      { title: "متى تكفي الخطوات الثابتة؟", paragraphs: ["إذا كان الطلب يمر دائمًا بمراحل معروفة، مثل استقبال نموذج ثم فحص الحقول ثم تجهيز مسودة، فابدأ بمسار محدد. يمكن أن يساعد النموذج في التصنيف أو الصياغة داخل مرحلة واحدة، بينما تتحكم الشيفرة في انتقال الطلب. المثال مقترح تصميمي، وليس قاعدة تلزم كل مؤسسة."] },
      { title: "متى نجرب وكيلًا؟", paragraphs: ["فكر في تجربة وكيل عندما تختلف الأدوات والخطوات باختلاف الحالة، ويحتاج النظام إلى فحص نتيجة ثم تحديد ما يليها. اختر مهمة محدودة يستطيع الفريق التحقق من نجاحها. لا تمنحه صلاحيات واسعة لمجرد أن النموذج يستطيع استخدام الأدوات."] },
      { title: "قائمة قرار عملية", list: ["اكتب نتيجة المهمة ومعيار قبولها قبل اختيار الأداة.", "حدد سقفًا للمحاولات والوقت والتكلفة.", "ابدأ بصلاحيات قراءة، ثم أضف الكتابة عند الحاجة مع مراجعة مناسبة.", "سجّل القرارات والأخطاء، ووفر مسارًا واضحًا للتصعيد البشري."] },
    ],
  },
  {
    slug: "choose-ai-model-with-evaluations",
    title: "كيف تختار نموذج ذكاء اصطناعي؟ ابدأ بمهامك",
    excerpt: "مقارنة عملية توازن جودة العربية وسرعة الاستجابة والتكلفة، بدل الاعتماد على ترتيب واحد أو انطباع سريع.",
    category: "tools", categoryLabel: "نماذج وأدوات", kind: "guide",
    tag: "اختبار ومقارنة", art: "evaluation", visual: "EVALS", label: "MEASURE WHAT MATTERS",
    sources: [{ name: "Google Cloud: نظرة عامة على تقييم الذكاء الاصطناعي التوليدي", url: "https://docs.cloud.google.com/gemini-enterprise-agent-platform/models/evaluation-overview" }],
    takeaway: "أفضل نموذج لمهمتك هو الذي يحقق معيارك على بيانات ممثلة، ضمن وقت وتكلفة تستطيع تحملهما.",
    sections: [
      { title: "ابدأ بعينة تمثل الاستخدام", paragraphs: ["تعتمد المقارنة المفيدة على أسئلة وطلبات تشبه العمل الفعلي. توضح وثائق Google Cloud مسارًا يبدأ بمجموعة تقييم، ثم معايير، ثم توليد النتائج وتفسيرها. يمكنك تطبيق المنطق نفسه بأداة بسيطة ومراجعة بشرية، قبل اختيار منصة تقييم متخصصة."] },
      { title: "مقترح تجربة صغيرة", paragraphs: ["اجمع، مثلًا، ثلاثين طلبًا منزوع البيانات الحساسة من نوع المهمة المستهدفة. أضف حالات سهلة وصعبة وأسئلة ناقصة المعلومات. اكتب ما الذي يجعل كل إجابة مقبولة، ثم اختبر النماذج بالشروط نفسها. حجم العينة هنا نقطة بداية تحريرية مقترحة؛ وقد تحتاج إلى عدد أكبر لقرار إطلاق موثوق."] },
      { title: "قارن أكثر من بُعد", list: ["الدقة: هل الإجابة صحيحة ومكتملة ويمكن التحقق منها؟", "العربية: هل تفهم المصطلحات والسياق وتكتب بلغة مناسبة؟", "الالتزام: هل تحترم صيغة المخرج وحدود المهمة؟", "التشغيل: كم يستغرق الطلب؟ وكم مرة يحتاج إلى إعادة؟", "التكلفة: ما تكلفة النتيجة المقبولة بعد المراجعة والمحاولات؟"] },
      { title: "اتخذ قرارًا قابلًا للمراجعة", paragraphs: ["احتفظ بإصدار النموذج وتاريخ الاختبار والإعدادات والعينة. راجع النتائج التي اختلف عليها المقيمون، وحدد الحالات التي يجب أن يحيلها النظام إلى شخص. أعد الاختبار عند تغيير النموذج أو تعليماته أو مصدر المعرفة؛ نتيجة قديمة لا تصف بالضرورة النسخة الجديدة من منتجك."] },
    ],
  },
  {
    slug: "first-ai-project-for-your-business",
    title: "أول مشروع ذكاء اصطناعي في شركتك: من أين تبدأ؟",
    excerpt: "إطار عملي مقترح لتحويل فكرة واسعة إلى تجربة صغيرة، بمسؤول واضح ونتيجة قابلة للقياس.",
    category: "business", categoryLabel: "الذكاء في الأعمال", kind: "guide",
    tag: "دليل قرار", art: "business", visual: "IMPACT", label: "START SMALL. LEARN FAST.",
    sources: [],
    takeaway: "اختر مشكلة متكررة، وبيانات متاحة، ومراجعًا يعرف الإجابة، قبل اختيار النموذج أو المنصة.",
    sections: [
      { title: "ابدأ من مهمة تؤلم الفريق", paragraphs: ["بدل هدف واسع مثل إدخال الذكاء الاصطناعي في الشركة، حدد مهمة واحدة: تجهيز مسودة رد، أو تلخيص طلبات، أو البحث في دليل داخلي. اكتب من يؤديها اليوم، وكم مرة تتكرر، وأين يضيع الوقت. هذا إطار تحريري مقترح من المجلة، وليس دراسة نتائج أو وعدًا بعائد."] },
      { title: "صف الوضع الحالي", paragraphs: ["قِس الوقت الذي تستغرقه المهمة بالطريقة الحالية، وسجل أبرز أسباب الخطأ. حدد معنى النتيجة المقبولة ومن يراجعها. إذا لم يكن معيار القبول واضحًا، فقد تنتج التجربة نصوصًا تبدو جيدة من دون أن توفر وقتًا أو تحسن الخدمة."] },
      { title: "صمّم تجربة محدودة", list: ["اختر عينة صغيرة يستطيع مسؤول المهمة مراجعتها كاملة.", "استخدم بيانات اختبار أو محتوى مصرحًا به، وحدد من يطّلع عليه.", "اجعل الناتج مسودة يراجعها موظف في البداية.", "حدد مدة التجربة وسقف تكلفتها وحالات إيقافها.", "احسب وقت المراجعة والتصحيح ضمن وقت الإنجاز."] },
      { title: "قرر على أساس ما تعلمته", paragraphs: ["في نهاية التجربة، قارن الزمن والجودة والأخطاء بالوضع الحالي. قد تكون الخطوة المناسبة توسيع العينة، أو تحسين البيانات، أو الاكتفاء بأتمتة بسيطة. النجاح ليس تشغيل نموذج في كل قسم؛ بل الوصول إلى طريقة عمل يفهمها الفريق ويستطيع مراقبتها وتحسينها."] },
    ],
  },
];

export const articlePublishedAt = (article) => article.publishedAt ?? magazine.published;
export const articleModifiedAt = (article) => article.modifiedAt ?? articlePublishedAt(article);
export const magazineArticles = [...automaticArticles, ...editorialArticles].sort((a, b) => Date.parse(articlePublishedAt(b)) - Date.parse(articlePublishedAt(a)));
export const magazineUpdatedAt = magazineArticles.reduce((latest, article) => Date.parse(articleModifiedAt(article)) > Date.parse(latest) ? articleModifiedAt(article) : latest, magazine.published);
export const articleShareImage = (article, language = "ar") => article.editions?.[language]?.shareImage
  ?? `/assets/og/riyadh-tech-${article.automated ? `source-${article.sourceId}` : article.slug}.png`;
export const articlePath = (article) => `${magazine.path}${article.slug}/`;
export const articleDate = (article) => article.eventDate ?? articlePublishedAt(article).slice(0, 10);
export const projectExampleText = (project) => [
  project.name, project.category, project.location, project.description,
  ...project.facts.map(fact => `${fact.label}: ${fact.value}`), ...project.scope,
  "قراءة المجلة: سؤال لمشروع مشابه", project.takeaway, project.image.caption, project.source.name,
].join("\n");
export const sectionText = (article, section) => [
  section.title, ...(section.paragraphs ?? []), ...(section.list ?? []),
  ...(section.links ?? []).map(link => link.name),
  ...(section.comparison ? (article.companyList?.items ?? []).map(company => `${company.name}: ${company.focus}. ${company.question}`) : []),
  ...(section.projects ? (article.projectExamples ?? []).map(projectExampleText) : []),
  ...(section.steps ?? []).map(step => `${step.title}: ${step.description}`),
].join("\n");
export const readingMinutes = (article) => {
  const words = article.wordCount ?? article.sections.map(section => sectionText(article, section)).join(" ").split(/\s+/u).length;
  return Math.max(1, Math.ceil(words / 180));
};
export const formatDate = (value) => new Intl.DateTimeFormat("ar-SA", { dateStyle: "long", calendar: "gregory", timeZone: "Asia/Riyadh" }).format(new Date(value.length === 10 ? `${value}T12:00:00+03:00` : value));
