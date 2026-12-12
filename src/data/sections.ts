export interface SectionMeta {
  slug: string;
  name: string;
  kicker: string;
  tagline: string;
  description: string[];
  featured: boolean;
}

export const SITE = {
  brand: 'asanshi',
  tagline: '工程 · 研究 · 写作',
  url: 'https://asanshi.cn',
  title: 'asanshi — 工程 · 研究 · 写作',
  description:
    '围绕软件工程实践、AI Agent 系统架构与科技行业一手招聘数据的中文研究与写作站点。',
  author: 'asanshi',
};

export const SECTIONS: SectionMeta[] = [
  {
    slug: 'ai-hiring',
    name: 'AI 招聘与求职',
    kicker: '专栏 01',
    tagline: '基于一线大厂公开招聘数据与高阶 JD 实证的工程趋势研究',
    description: [
      '聚焦互联网与科技大厂 AI 研发、Agent 基础设施及高阶后端架构岗位的真实需求演进。',
      '所有研究尽量基于明确基准日的公开岗位核验与结构化样本统计，剥离情绪化叙事，沉淀可复用的能力画像、面试架构框架与转型路径。',
    ],
    featured: true,
  },
];

export function getSectionBySlug(slug: string): SectionMeta | undefined {
  return SECTIONS.find((s) => s.slug === slug);
}
