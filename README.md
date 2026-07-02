# 滕浩的个人主页

构建于 [Astro](https://astro.build),部署在 GitHub Pages。

## 开发

```bash
npm install
npm run dev
```

默认地址: http://localhost:4321

## 构建

```bash
npm run build
```

输出到 `dist/`,纯静态站点,可直接放到任何静态托管。

## 部署到 GitHub Pages

1. 在 GitHub 上创建仓库 `tenghao.github.io`(用户名替换)
2. `git init` 并推送到 `main` 分支
3. 构建产物 push 到 `gh-pages` 分支:
   ```bash
   npm run build
   npx gh-pages -d dist
   ```
4. 在仓库 Settings → Pages 选择 `gh-pages` 分支
5. 访问 `https://rainjacy.github.io/tenghao.github.io/`

## 内容编辑

- 工作经历:`src/content/experience/*.md`
- 项目经验:`src/content/projects/*.md`
- 文章:`src/content/writing/*.md`
- 演讲:`src/content/speaking/*.md`
- 全局信息(姓名/邮箱/电话):`src/consts.ts`

## 简历 PDF

把简历 PDF 放到 `public/resume.pdf`。