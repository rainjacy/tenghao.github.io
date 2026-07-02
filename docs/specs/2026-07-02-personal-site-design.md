# 个人主页设计文档

**主题**: 滕浩的个人主页
**日期**: 2026-07-02
**状态**: 已确认,待实施

## 1. 目标

构建一个专业、可信的个人主页,作为滕浩对外展示的官方门户。主要面向:
- 招聘方 / HR / 猎头 (快速了解资历)
- 技术决策者 / CTO / 架构师同行 (技术深度)
- 潜在合作客户 / 银行方 (同类项目经验)
- 同行 / 朋友 / 社区 (了解个人)

## 2. 内容定位

- **目的**: 求职 + 找合作 (主),个人展示 (辅)
- **身份**: 复合型 — 资深工程师 × 架构师 × 技术 Leader (不贴单一标签)
- **内容数据来源**: 现有简历 [个人简历-滕浩.docx] (12 个项目、24 年经验、教育背景、技能栈、自我评价)

## 3. 设计调性

- **风格**: 专业克制 (Notion / Linear / Vercel 风格)
- **配色**: 深蓝 + 灰白
  - 主色: #0f172a (深石板蓝), #1e3a8a (深蓝)
  - 强调色: #1e3a8a
  - 背景: #f8fafc, #ffffff
  - 辅助: #94a3b8 (中灰), #cbd5e1 (浅灰)
  - 文字: #0f172a (主), #475569 (次), #94a3b8 (辅)
- **版式**: 顶部导航 + 单列内容
  - 顶部一条横栏固定导航 (姓名 + 模块锚点)
  - 主体内容居中,最大宽度 720-800px
  - 大量留白,行高宽松

## 4. 信息架构

10 个模块 (按页面顺序):

1. **Hero 首屏** — 姓名、一句话定位、联系方式 CTA
2. **About 关于我** — 2-4 段自我介绍
3. **Experience 工作经历** — 时间倒序列表
4. **Projects 项目经验** — 12 个项目(脱敏,讲技术方案/角色/思路)
5. **Skills 技能栈** — 后端/前端/数据/工具分类
6. **Education 教育背景** — 学历专业
7. **Writing 文章** — 暂为空,有内容再补
8. **Speaking 演讲分享** — 暂为空,有内容再补
9. **Contact 联系** — 邮箱/电话/微信二维码
10. **Resume Download 简历下载** — PDF 简历下载链接

## 5. 内容策略

### 5.1 项目案例脱敏规则
- 客户名: 浦发 → "某全国性股份制银行"; 山东城商行 → "某省级城商联盟"
- 业务数据: 删去具体数字,改为"显著提升"等定性描述
- 技术细节: 保留,可作为能力证明

### 5.2 文案来源
- 主体内容: 来自现有简历 (中文)
- 顶部 Hero 英文标语: 现编,需展示复合定位 (e.g. "Senior Engineer · Architect · Tech Lead")
- About 段落: 综合简历"自我评价" + 适度润色

## 6. 技术方案

- **静态站点生成器**: Astro (支持 Markdown 内容集合、TypeScript、性能优秀)
- **样式**: 原生 CSS + CSS 变量 (不引入 Tailwind,保持轻量)
- **字体**: 系统字体栈 + 中英文混排 (PingFang SC / Microsoft YaHei)
- **图标**: 内联 SVG (无第三方依赖)
- **部署**: GitHub Pages (用户已有 GitHub 账号)
- **构建命令**: `npm run build` → 输出 `dist/`
- **CI**: 用户本地构建并 push 到 `gh-pages` 分支 (本期不引入 GitHub Actions 自动化)

## 7. 项目结构

```
个人主页/
├── docs/
│   └── specs/
│       └── 2026-07-02-personal-site-design.md
├── src/
│   ├── components/
│   │   ├── Nav.astro           # 顶部导航
│   │   ├── Hero.astro          # 首屏
│   │   ├── About.astro         # 关于我
│   │   ├── Experience.astro    # 工作经历
│   │   ├── Projects.astro      # 项目经验
│   │   ├── Skills.astro        # 技能栈
│   │   ├── Education.astro     # 教育背景
│   │   ├── Writing.astro       # 文章
│   │   ├── Speaking.astro      # 演讲
│   │   ├── Contact.astro       # 联系
│   │   └── Resume.astro        # 简历下载
│   ├── content/
│   │   ├── config.ts           # 内容集合 schema
│   │   ├── experience/         # 工作经历 MD
│   │   ├── projects/           # 项目经验 MD
│   │   ├── writing/            # 文章 MD (暂空)
│   │   └── speaking/           # 演讲 MD (暂空)
│   ├── layouts/
│   │   └── BaseLayout.astro
│   ├── styles/
│   │   └── global.css          # CSS 变量 + 全局样式
│   ├── pages/
│   │   └── index.astro         # 主页
│   └── consts.ts               # 全局常量(姓名/邮箱/电话等)
├── public/
│   ├── favicon.svg
│   └── resume.pdf              # 简历 PDF
├── astro.config.mjs
├── package.json
├── tsconfig.json
└── README.md
```

## 8. 验收标准

- [ ] 主页 10 个模块全部呈现,内容来自简历
- [ ] 视觉风格: 顶部导航 + 单列内容,深蓝/灰白色系,留白充足
- [ ] 响应式: 桌面 1280px 居中显示,移动端 375px 可读
- [ ] 构建产物纯静态,可直接部署到 GitHub Pages
- [ ] 联系方式真实有效 (用户已提供)
- [ ] 简历 PDF 可下载
- [ ] Lighthouse 性能/可访问性评分 ≥ 90

## 9. 范围之外 (本期不做)

- 博客后台 / CMS 集成
- 评论系统
- 访客分析
- i18n 多语言
- 暗色模式
- 简历在线编辑器

## 10. 实施步骤

1. 初始化 Astro 项目,安装依赖
2. 配置全局样式 + CSS 变量
3. 创建组件 + 主页框架
4. 迁移简历数据到内容集合
5. 准备简历 PDF 导出
6. 本地预览验证
7. 编写部署文档
