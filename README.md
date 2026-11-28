# RSI 数据平台

Next.js 前端包含首页 Java 联调、原生编排画布、Memory 工作流、实验看板和 Spider / BIRD / BEAVER 案例页。[后端](https://github.com/twilight411/rsi-data-spring-boot) · [第四轮问题清单](https://github.com/twilight411/rsi-data-spring-boot/blob/main/cases/README.md) · [画布源码](https://github.com/twilight411/rsi-data-visual)

## 本地启动

用 nvm 安装并启用 Node.js 24.11.1。准备 pnpm 10.32.1，将本仓库和 rsi-data-visual 克隆到同一父目录。

```powershell
node -v
npm.cmd install -g pnpm@10.32.1
Push-Location ../rsi-data-visual
pnpm.cmd dlx yarn@1.22.22 install --frozen-lockfile --ignore-scripts
pnpm.cmd dlx esbuild@0.25.12 demo/index.tsx --bundle --minify --platform=browser --target=es2020 --loader:.svg=dataurl --loader:.png=dataurl --loader:.jpg=dataurl --outfile=../rsi-data-platform/public/rsi-visual/index.js
Copy-Item ../rsi-data-platform/public/rsi-visual/index.js ../rsi-data-platform/public/visual/diagram.js
Pop-Location
pnpm.cmd install --frozen-lockfile
$env:RSI_BACKEND_URL = 'http://127.0.0.1:30845'
pnpm.cmd dev --hostname 127.0.0.1 --port 3001
```

启动后访问 [首页](http://127.0.0.1:3001/)、[原生画布](http://127.0.0.1:3001/visual-editor) 或 [Spider、BIRD 与 BEAVER 案例工作流](http://127.0.0.1:3001/case-workflows)。首页连接 Java 后端。案例页通过开发代理连接 Python 工作流服务 8790，从本地 SQLite 或 MySQL 运行。实验看板展示冻结统计和选定案例明细。历史实时单题入口需要原 Memory 边车，历史 BIRD 双臂入口需要试点 Java 路由和回放材料。


## 上游说明

This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
