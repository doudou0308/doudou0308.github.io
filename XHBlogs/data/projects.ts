export const projectCategories = ['学习应用', '开发工具', '其他项目'] as const;

export type Project = {
  id: string;
  name: string;
  description: string;
  category: typeof projectCategories[number];
  githubUrl: string;
  tags: string[];
  featured?: boolean;
  guide?: { label: string; url: string };
  release?: { version: string; url: string };
};

const github = 'https://github.com/doudou0308';

export const projectsData: Project[] = [
  {
    id: 'exammind',
    name: 'ExamMind Studio',
    description: '题库与在线考试工作台，支持 DeepSeek 辅助出题、智能组卷、错题分析和学习周报。',
    category: '学习应用',
    githubUrl: github + '/ExamMind_Studio',
    tags: ['Spring Boot', 'Vue 3', 'MySQL', 'DeepSeek'],
    featured: true,
    guide: { label: '课程设计指南', url: github + '/ExamMind_Studio/blob/main/docs/course-design.md' },
  },
  {
    id: 'multilang-oj',
    name: 'MultiLang OJ',
    description: '面向编程练习的本地判题系统。支持在网页上编写 Java 或 C，运行测试用例并查看提交记录。',
    category: '学习应用',
    githubUrl: github + '/MultiLang-OJ-LLM',
    tags: ['Spring Boot', 'Vue 3', 'Java', 'C'],
    featured: true,
  },
  {
    id: 'agent-docker-tools',
    name: 'Agent Docker Tools',
    description: '用 Docker Compose 搭建本地样本分析环境，集成 Ghidra、GhidraMCP 和可选的 CTF 分析工具。离线报告镜像可在断网环境生成样本报告。',
    category: '开发工具',
    githubUrl: github + '/agent-docker-tools',
    tags: ['Docker Compose', 'Python', 'Ghidra', 'MCP'],
    featured: true,
    guide: { label: '核心版说明', url: github + '/agent-docker-tools/blob/master/docs/core-release.md' },
    release: { version: 'v0.5.0', url: github + '/agent-docker-tools/releases/tag/v0.5.0' },
  },
  {
    id: 'ctf-wiki',
    name: 'CTF Wiki',
    description: '一套可在 Obsidian 里按主题查阅的 CTF 学习笔记，用链接组织概念和参考资料。',
    category: '开发工具',
    githubUrl: github + '/ctf-wiki',
    tags: ['Obsidian', 'Markdown', '知识库'],
  },
  {
    id: 'rally-navigator',
    name: 'Rally Navigator 汉化',
    description: '为拉力赛路书软件提供简体中文翻译，并附带安装与还原脚本。',
    category: '其他项目',
    githubUrl: github + '/Rally-Navigator-translate-CN',
    tags: ['本地化', 'Python', 'PowerShell'],
  },
  {
    id: 'campus-second-hand',
    name: '校园二手交易平台',
    description: '校园二手交易的静态网页原型，展示商品分类、浏览和发布表单。',
    category: '其他项目',
    githubUrl: github + '/campus-second-hand',
    tags: ['HTML', 'CSS', 'JavaScript', '网页原型'],
  },
];
