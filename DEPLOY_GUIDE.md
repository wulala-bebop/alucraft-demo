# AluCraft GitHub Pages 部署指南

按照以下 3 个简单步骤，即可将您的网站永久发布到公网。

### 第一步：创建 GitHub 仓库
1. 登录您的 [GitHub](https://github.com/) 账号。
2. 点击右上角的 **+** 号，选择 **New repository**。
3. 仓库名称（Repository name）填写 `alucraft`（或者您喜欢的任何名称）。
4. 选择 **Public**，然后点击底部的 **Create repository**。

### 第二步：上传代码
**最简单的方法（无需安装 Git）：**
1. 在新创建的仓库页面，点击 **uploading an existing file** 链接。
2. 将我提供给您的 `alucraft-github-deploy.zip` 解压后的所有文件拖入网页中。
3. 点击底部的 **Commit changes** 按钮。

### 第三步：开启 Pages 服务
1. 在仓库页面点击顶部的 **Settings**（设置）。
2. 在左侧菜单栏找到 **Pages**。
3. 在 **Build and deployment** 部分，确保 Source 选择的是 **Deploy from a branch**。
4. 在 Branch 部分，选择 **main** 分支，目录选择 **/(root)**，点击 **Save**。
5. 等待约 1-2 分钟，页面顶部会出现您的永久访问链接！

---

## 💡 部署后的维护
*   **修改代码**：直接在 GitHub 网页上编辑文件，保存后网站会自动更新。
*   **管理模板**：访问您的 `https://您的用户名.github.io/alucraft/admin.html` 即可进入后台管理。
*   **数据同步**：目前数据保存在浏览器本地。如果您在电脑上添加了模板，在手机上访问时需要重新添加，或者导出/导入数据。
