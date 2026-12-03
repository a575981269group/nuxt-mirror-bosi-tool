# Bosi Tool · 出海 B2B 站点镜像

静态前端（保留原站 URL 结构）+ 独立 WordPress 商品后台：**页面代码在仓库，商品数据在 WP，运行时图库外置在服务器。**

- 线上：<http://206.119.177.72/bosi-tool/>
- 原站：<https://www.bosi-tool.com/>
- 商品 **99** 条 · 静态 HTML 107 个 · 运行时图库 648 张（WP 媒体库，13 MB）
- 架构、REST 契约与部署细节：[ARCHITECTURE.md](ARCHITECTURE.md)

![Bosi Tool 详情页](docs/preview.png)

## 这是什么

`https://www.bosi-tool.com/` 的 1:1 静态镜像，再挂一套独立 WordPress 当商品数据源。前端**不预渲染商品**：列表与详情都由浏览器向 `mirror/v1` REST 取数渲染，所以后台改一个商品、换一张图，刷新即可见 —— 不用重新构建，也不用发版。

石材 / 瓷砖加工工具站，商品页含大图库与使用场景说明。

## 能力清单

- **列表页**（[`products.html`](products.html)）：按容器宽度算列数，分页拉取全部 99 条商品渲染卡片。
- **详情页**：统一 `product.html?slug=<slug>`；`slugFromPath()` 兼容 `/products/<slug>/` 这类服务端 rewrite（nginx 内部跳转不改地址栏，读不到 query 时从路径反推）。
- **图库**：主图 + 细节图；模板缺容器时运行时自动补一个响应式网格，不会出现“有容器没图”。
- **正文与参数**：`post_content` 直接渲染，`MOQ / Lead time / Certifications / 型号` 由商品 meta 生成 At-a-glance 区块，与正文不重复。
- **后台**：`/wp-bosi-tool/wp-admin/`，商品 = 自定义类型 `product`，带图库、参数、来源链接 metabox。
- **图片自持**：商品主图托管在自家 WordPress 媒体库（`wp-content/uploads`，648 张 / 13 MB），页面里用站内绝对地址，不再依赖原站 CDN。
- **404 兜底**：未归档的深层路径落到 `404.html`，自动跳回最近的已归档栏目。

## 目录结构

```
.
├── index.html                首页
├── products.html              列表页
├── product.html              统一详情页模板（内容由 assets/wp-runtime.js 注入）
├── assets/
│   ├── wp-runtime.js         运行时：取 REST、渲染列表/详情/图库/参数
├── news / manual-tools / power-tools / cordless-power-tools / manual-cutting-tools / manual-clamping-tools …  归档页（保留原站 URL 结构）
├── 404.html
├── ARCHITECTURE.md           前后端架构说明
└── README.md
```

## 资产策略

| 内容 | 放哪 | 进 git |
| --- | --- | --- |
| HTML / CSS / JS / 模板 | 本仓库 | ✅ |
| 页面内嵌图片与字体（645 个） | 本仓库 | ✅ |
| WordPress 数据库（商品与 meta） | 服务器 | ❌ |

克隆本仓库得到约 **47.6 MB**（827 个文件）。页面内嵌图片随归档入库；商品主图在 WP 媒体库（`wp-content/uploads`），迁移时需连同数据库一起备份。

## 本地预览

```bash
python3 -m http.server 8080    # 打开 http://localhost:8080/
```

接口默认指向线上 WP（页面里的 `window.WP_CFG.api`）。要接自己的后端，把它改成 `https://<your-host>/wp-bosi-tool/wp-json/mirror/v1` 即可 —— 前端没有其他耦合。

## 部署

nginx 片段（完整版见 [ARCHITECTURE.md](ARCHITECTURE.md)）：

```nginx
location /bosi-tool/ {
    alias /var/www/sites/bosi-tool/;
    try_files $uri $uri/ /bosi-tool/404.html;
}
location /wp-bosi-tool/ {
    alias /var/www/wp-bosi-tool/;
    index index.php;
    location ~ \.php$ { include snippets/fastcgi-php.conf; fastcgi_pass unix:/run/php/php8.1-fpm.sock; }
}
```

## 数据统计

| 指标 | 数值 |
| --- | --- |
| 商品数（WP 后台） | 99 |
| 静态 HTML | 约 107 个 |
| 运行时图库 | 648 张（WP 媒体库，13 MB） |
| 仓库体积 | 47.6 MB（827 文件） |

## 更新记录

- `e0722ad docs: rewrite README for current static-front + WP architecture (real stats, asset policy, preview)`
- `7f6a067 fix(detail): render product body/specs/breadcrumb from REST; runtime v6 (specs block, empty-gallery fill, no duplicate spec table)`
- `0ec06ce docs: add ARCHITECTURE.md (frontend shell + WP mirror/v1) and .gitignore for server-side assets`

## 同一批次的其它站点

- [Solarran](https://github.com/a575981269group/nuxt-mirror-solarran) · <http://206.119.177.72/solarran/>
- [Yaju Furniture](https://github.com/a575981269group/nuxt-mirror-yajufurniture) · <http://206.119.177.72/yajufurniture/>
- [Frontech](https://github.com/a575981269group/nuxt-mirror-frontech) · <http://206.119.177.72/frontech/>
- [Shibao Brake Parts](https://github.com/a575981269group/nuxt-mirror-shibaobrakeparts) · <http://206.119.177.72/shibaobrakeparts/>
- [Horizbox](https://github.com/a575981269group/nuxt-mirror-horizbox) · <http://206.119.177.72/horizbox/>
- [Fsecome](https://github.com/a575981269group/nuxt-mirror-fsecome) · <http://206.119.177.72/fsecome/>
- [CHZM Lighting](https://github.com/a575981269group/nuxt-mirror-chzmlighting) · <http://206.119.177.72/chzmlighting/>

## 说明

静态页面与文案版权归 <https://www.bosi-tool.com/> 所有，本仓库仅用于自托管迁移与二次开发；商品数据由 WordPress 维护，可自由增删改。
