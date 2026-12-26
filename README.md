# 个人开源实用工具集官网（GitHub Pages）

在线地址：https://xiangyu-bd.github.io/

## 目录结构

```text
.
├── site-config.js    # 全站唯一配置（站名、副标题、所有 App 列表）
├── index.html        # 多 App 总首页（/）
├── suiji/
│   └── index.html    # 随记 Suiji 独立专页（/suiji/）
└── .nojekyll         # 跳过 Jekyll 编译，纯静态秒级部署
```

## 日常维护

1. **修改站名 / 品牌标语**：仅需修改 `site-config.js` 中的 `brandName` / `brandEn` / `brandMark` / `intro`，首页和所有子 App 页顶栏/页脚自动同步。
2. **上架新的 App**：
   - 在根目录新建一个子目录（例如 `new-app/index.html`）；
   - 在 `site-config.js` 的 `apps` 数组中追加一条配置；
   - `git push` 到 `main` 分支后约 30 秒自动上线。
