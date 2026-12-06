# 奇闻之境解谜和地图 · PWA 1.2
原创：小红书 @魔兽世界宇宙司司。由原插件 0.2.1 的微信移植版转换。

## 免费发布到 GitHub Pages
1. 解压 ZIP，登录 https://github.com/ ，创建一个公开仓库，例如 qiwen-puzzle。
2. 在仓库 Code 页面选择 Add file → Upload files，将解压后 QiWenPWA 文件夹**里面**的文件和 maps 文件夹上传到仓库根目录（index.html 必须在根目录）。tests 和 README 可选。
3. Commit changes。进入 Settings → Pages，在 Build and deployment 中选择 Deploy from a branch，选择 main 和 /(root)，保存。
4. 在 Pages 页面查看生成的网址（通常为 https://你的用户名.github.io/qiwen-puzzle/ ，以实际显示为准）。打开网页测试。
5. iPhone 用 Safari 打开这个 HTTPS 网址，点击分享 → 添加到主屏幕（如有“作为网页 App 打开”选项，保持开启）。首次在线打开并完成缓存后才能尝试离线使用。浏览器可能清理缓存和本地盘面。

## 功能和限制
六种求解工具、两张原版地图（另两张保留占位）、本地盘面保存、Web Worker 计算与取消、PWA 图标和 Service Worker 离线缓存。地图使用加减按钮缩放及拖动滚动；未实现地图专用双指手势。没有后端、登录、付费 API 或微信依赖。复杂谜题沿用上一版计算上限，未找到解并不等于无解。

本地开发可在目录中运行 `python -m http.server 8000`，用浏览器打开 http://localhost:8000 。直接双击 HTML 无法保证 Worker 或离线缓存功能。

测试：`node tests/solvers.test.js` 九组算法测试；`node tests/template.test.js` 首页、六种棋盘、关于页面模板检查。均通过。浏览器访问测试地址被当前环境策略拦截，尚未进行真实浏览器及 iPhone 验收，特别是触控、Worker、Service Worker、离线和安装。尚未部署到公开网址。发布前请核实地图及游戏素材版权和社群链接。

注意：GitHub Pages 在中国大陆访问可能不稳定。若更新文件，请同步修改 sw.js 的缓存版本名称，避免旧版本缓存。
