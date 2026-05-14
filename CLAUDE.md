# shop-html 项目代码规范

## HTML5 规范

### 语义化标签
- 必须使用 HTML5 语义标签：`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`
- 禁止全用 `<div>` 堆砌页面结构
- `<main>` 页面中只出现一次

### 表单规范
- 所有 `<input>` / `<select>` / `<textarea>` 必须关联 `<label>`（for 属性或嵌套）
- 必填字段加 `required` 属性
- 邮箱/电话使用对应 type：`type="email"`, `type="tel"`

### 通用规则
- 属性值用双引号：`class="btn"`
- 图片必须写 `alt` 属性（装饰性图片 `alt=""`）
- 缩进：2空格
- 编码：UTF-8

## CSS3 规范

### 命名约定
- 类名采用 kebab-case：`.product-card`, `.cart-item`
- 禁止使用拼音命名
- 避免 ID 选择器做样式，ID 仅用于 JS 锚点和表单关联

### 布局
- 页面级布局使用 CSS Grid
- 组件内部布局使用 Flexbox
- 禁止使用浮动布局（float）
- 间距使用 gap 属性，不用 margin 模拟间距

### CSS 变量（必须在 common.css 中统一定义）
```css
:root {
  --color-primary: #e4393c;
  --color-primary-hover: #c1272d;
  --color-text: #333;
  --color-text-light: #666;
  --color-text-lighter: #999;
  --color-bg: #f5f5f5;
  --color-white: #fff;
  --color-border: #e0e0e0;
  --shadow-card: 0 2px 8px rgba(0,0,0,0.08);
  --radius-sm: 4px;
  --radius-md: 8px;
  --max-width: 1200px;
  --header-height: 60px;
}
```

### 响应式
- 移动优先：基础样式为移动端，通过 `min-width` 媒体查询向上适配
- 断点：`768px`（平板）、`1024px`（桌面）
- 使用 `rem` 做字体单位，`px` 做边距单位
- 图片容器使用 `max-width: 100%` 防止溢出

### 通用规则
- 引入 reset 样式或手动重置 margin/padding/box-sizing
- 每个页面独立一个 CSS 文件，公共样式放 common.css
- 颜色必须使用 CSS 变量，禁止硬编码色值

## JavaScript 规范

### ES6+ 语法
- 使用 `const` / `let`，禁用 `var`
- 字符串使用模板字面量：`Hello ${name}`
- 使用箭头函数处理回调
- DOM 操作使用 `querySelector` / `querySelectorAll`

### 模块化
- 购物车逻辑集中在 `js/cart.js`，导出 `Cart` 对象
- 公共工具函数放 `js/common.js`
- 页面专属逻辑在页面内 `<script>` 或独立 JS 文件
- 跨页面状态通过 `localStorage` + `storage` 事件同步

### 数据存储
- 购物车数据读/写统一通过 `Cart` 模块，禁止直接操作 localStorage
- Key 命名：`shop_cart`, `shop_orders`
- 存储前 JSON.stringify，读取后 JSON.parse，读取必须 try-catch

### 通用规则
- 禁止使用 `alert()` 做提示，统一使用页面内 toast/弹窗组件
- 金额计算使用整数（分），显示时转为元
- 用户操作后必须有反馈（按钮文字变化/禁用状态/toast提示）
- 缩进：2空格，字符串使用单引号

## 文件组织结构
```
shop-html/
├── index.html          # 首页
├── products.html       # 商品列表
├── product-detail.html # 商品详情
├── cart.html           # 购物车
├── checkout.html       # 结算页
├── CLAUDE.md           # 本规范文件
├── plan.md             # 项目需求文档
├── css/
│   ├── common.css      # 全局样式（必须第一个引入）
│   └── [page].css      # 页面专属样式
├── js/
│   ├── common.js       # 公共工具函数
│   ├── cart.js         # 购物车管理模块
│   └── data/
│       └── products.js # 商品静态数据
└── images/             # 图片资源
```

## 开发流程
1. 先写 HTML 结构（语义化标签，确保无障碍）
2. 再写 CSS 样式（引用变量，响应式适配）
3. 最后写 JS 逻辑（数据绑定、事件处理）
4. 每个页面完成后测试：导航、表单、购物车联动
