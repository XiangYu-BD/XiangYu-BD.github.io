# Zero Makes Site Rules

本仓托管个人开源工具集官网 **Zero Makes**（`https://xiangyu-bd.github.io/`），各 App 源码保持同级独立 Git 仓库。

- 品牌与作品清单统一在 `site-config.js` 维护；新增 App 时新建子目录并追加一条配置。
- 提交前先 `git pull --ff-only origin main`，避免覆盖其他 App 页面的更新。
- 保持纯静态零依赖，不引入跟踪脚本，不提交任何个人邮箱、内网 IP、密钥或真实隐私数据。
- 使用 GitHub 匿名署名 `Zero <37575951+XiangYu-BD@users.noreply.github.com>` 提交。
