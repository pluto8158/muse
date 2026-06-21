# 🎨 MUSE Digital Gallery

> ⚠️ **本项目为纯前端项目（Frontend Only）**，未包含后端服务，数据通过前端模拟（如 Context + 静态数据），所有用户认证、购物车、收藏、通知等状态均保存在内存中，刷新页面后会重置。

一个面向艺术爱好者与创作者的数字艺术画廊平台，提供艺术品发现、收藏、购买与艺术家社区等完整功能。

## ✨ 功能特性

- 🏠 **首页展示** - 精选艺术作品轮播与推荐
- 🔍 **发现页** - 浏览海量艺术作品
- 👨‍🎨 **艺术家主页** - 查看艺术家详细信息与作品集
- 🖼️ **作品详情** - 深入了解每件艺术作品
- ❤️ **我的收藏** - 收藏喜爱的艺术作品
- 🛒 **购物车与结算** - 完整的电商购买流程
- 🔔 **通知中心** - 实时接收系统消息
- ⚙️ **个人设置** - 自定义账户偏好
- 🔎 **搜索功能** - 快速查找艺术家与作品
- 🔐 **用户认证** - 注册、登录、密码重置

## 🛠️ 技术栈

- **类型**: 纯前端 SPA（单页应用）
- **框架**: [React 18](https://react.dev/)
- **构建工具**: [Vite 5](https://vitejs.dev/)
- **语言**: [TypeScript](https://www.typescriptlang.org/)
- **样式**: [Tailwind CSS 3](https://tailwindcss.com/)
- **路由**: [React Router DOM 6](https://reactrouter.com/)
- **状态管理**: React Context API（无后端、无数据库）

## 📁 项目结构

```
MUSE/
├── design/              # 设计稿（不参与版本控制）
└── REACT/               # React 应用源码
    ├── src/
    │   ├── components/  # 公共组件
    │   │   ├── Navbar.tsx
    │   │   └── Footer.tsx
    │   ├── pages/       # 页面组件
    │   │   ├── HomePage.tsx
    │   │   ├── DiscoverPage.tsx
    │   │   ├── ArtworkDetailPage.tsx
    │   │   ├── ArtistPage.tsx
    │   │   ├── CartPage.tsx
    │   │   ├── CheckoutPage.tsx
    │   │   ├── FavoritesPage.tsx
    │   │   ├── NotificationsPage.tsx
    │   │   ├── SettingsPage.tsx
    │   │   ├── SearchPage.tsx
    │   │   ├── AboutPage.tsx
    │   │   ├── LoginPage.tsx
    │   │   └── RegisterPage.tsx
    │   ├── store/       # 全局状态
    │   │   ├── authStore.tsx
    │   │   └── cartStore.tsx
    │   ├── data/        # 静态数据
    │   ├── App.tsx
    │   ├── main.tsx
    │   └── index.css
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    ├── tsconfig.json
    └── vite.config.ts
```

## 🚀 快速开始

### 环境要求

- Node.js >= 16
- npm 或 yarn 或 pnpm

### 安装依赖

```bash
cd REACT
npm install
```

### 启动开发服务器

```bash
npm run dev
```

应用将运行在 [http://localhost:5173](http://localhost:5173)

### 构建生产版本

```bash
npm run build
```

构建产物将输出到 `dist/` 目录。

### 预览生产构建

```bash
npm run preview
```

### 代码检查

```bash
npm run lint
```

## 📜 可用脚本

| 脚本 | 说明 |
|------|------|
| `npm run dev` | 启动 Vite 开发服务器 |
| `npm run build` | 构建生产版本到 `dist/` |
| `npm run preview` | 本地预览生产构建 |
| `npm run lint` | 运行 ESLint 代码检查 |

## 🗺️ 路由说明

| 路径 | 页面 |
|------|------|
| `/` | 首页 |
| `/login` | 登录 |
| `/register` | 注册 |
| `/discover` | 发现 |
| `/artwork/:id` | 作品详情 |
| `/cart` | 购物车 |
| `/checkout` | 结算 |
| `/favorites` | 我的收藏 |
| `/notifications` | 通知中心 |
| `/settings` | 个人设置 |
| `/search` | 搜索结果 |
| `/about` | 关于我们 |
| `/artists` | 艺术家列表 |
| `/artist/:id` | 艺术家主页 |

## 📄 许可证

MIT License

---

如有问题或建议，欢迎提交 Issue 或 PR。
