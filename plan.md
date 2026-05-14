# shop-html 项目需求与技术方案

## 项目目标
使用纯 HTML5/CSS3/JavaScript 开发一个功能完整的电商网站前端，无需后端服务和数据库。

## 功能需求

### 首页
- 顶部导航栏：Logo、搜索框、购物车图标（显示数量徽标）
- 分类导航菜单（6个分类：手机数码、电脑办公、家用电器、服饰鞋包、食品生鲜、图书音像）
- 轮播横幅（3张，自动播放）
- 推荐商品区（6个推荐商品卡片）
- 促销商品区（倒计时 + 4个促销商品）
- 页脚：版权信息、联系方式

### 商品列表页
- 左侧分类筛选栏
- 顶部排序栏（默认/价格升序/价格降序）
- 搜索关键词高亮
- 商品网格展示（响应式：4列→3列→2列→1列）
- 加入购物车按钮

### 商品详情页
- 商品大图（模拟多图切换）
- 商品名称、价格（原价+促销价）
- 规格选择（颜色/尺寸）
- 数量选择器（加减按钮，最小1）
- 加入购物车 / 立即购买
- 商品描述

### 购物车页
- 购物车列表（图片、名称、规格、单价、数量、小计）
- 全选/取消全选
- 单个删除/批量删除
- 数量调整
- 合计金额
- 去结算按钮

### 结算页
- 收货信息表单（姓名、电话、地址）
- 订单商品清单
- 总价显示
- 提交订单按钮（成功后跳转订单完成页）

### 通用功能
- 购物车状态：导航栏实时显示购物车数量
- 页面间购物车数据同步（localStorage + storage 事件）
- Toast 消息提示
- 响应式布局（桌面/平板/手机）

## 技术方案

### 数据存储
| 数据类型 | 存储方式 | Key |
|---------|---------|-----|
| 商品数据 | JS静态文件 | js/data/products.js |
| 购物车 | localStorage | shop_cart |
| 订单记录 | localStorage | shop_orders |

### 商品数据结构
```js
{
  id: 1,
  name: '商品名称',
  category: '手机数码',
  price: 299900,       // 单位：分
  originalPrice: 399900,
  images: ['/images/p1.jpg'],
  specs: { color: ['黑色','白色'], size: ['S','M','L'] },
  stock: 100,
  sales: 1234,
  isPromotion: false,
  isRecommended: false
}
```

### 购物车数据结构
```js
{
  items: [
    {
      productId: 1,
      name: '商品名称',
      image: '/images/p1.jpg',
      price: 299900,        // 加入时单价（分）
      spec: { color: '黑色', size: 'M' },
      quantity: 2
    }
  ]
}
```

### 页面路由
- 纯静态页面跳转，使用 `<a>` 标签和 `window.location`
- 商品ID通过 URL 参数传递：`product-detail.html?id=1`
- 搜索关键词通过 URL 参数传递：`products.html?q=关键词`
- 分类筛选通过 URL 参数传递：`products.html?category=手机数码`

## 浏览器兼容性
- Chrome 90+
- Firefox 88+
- Edge 90+
- Safari 14+

## 性能要求
- 首次内容绘制 < 1s
- 图片使用占位图服务（placeholder.com 或 CSS 渐变模拟）
- CSS 文件合并为单文件引入（每页 common.css + 页面专属CSS，共2个）
