# 果农助农小程序 - 技术设计文档 (Technical Design Document)

| 项目名称 | 果农直通车 (Fruit Direct) |
| :--- | :--- |
| **文档状态** | 正式版 (Official) |
| **当前版本** | v2.0.0 |
| **最后更新** | 2026-01-06 |
| **关联文档** | PRD v2.0 |

---

## 目录 (Table of Contents)

1. [文档控制 (Document Control)](#1-文档控制-document-control)
2. [系统架构 (System Architecture)](#2-系统架构-system-architecture)
3. [数据库设计 (Database Design)](#3-数据库设计-database-design)
4. [API 接口规范 (API Specifications)](#4-api-接口规范-api-specifications)
5. [核心业务流程 (Core Business Flows)](#5-核心业务流程-core-business-flows)
6. [UI/UX 技术实现 (UI/UX Technical Implementation)](#6-uiux-技术实现-uiux-technical-implementation)

---

## 1. 文档控制 (Document Control)

### 1.1 版本历史 (Version History)

| 版本号 | 日期 | 修改描述 |
| :--- | :--- | :--- |
| v2.0.0 | 2026-01-06 | 适配 PRD v2.0：新增 SKU 多规格支持、故事内容结构、极速发布逻辑 |
| v1.0.0 | 2026-01-06 | 初始草稿 |

---

## 2. 系统架构 (System Architecture)

### 2.1 总体架构 (Serverless)

本系统基于 **微信云开发 (WeChat CloudBase)** 构建，利用其免运维、弹性扩容的特性，支撑高清图片展示和高并发抢购场景。

```mermaid
graph TD
    subgraph "Client Side (小程序)"
        Buyer[消费者端: 沉浸式体验]
        Seller[果农端: 极简发布]
    end

    subgraph "Cloud Backend (云开发)"
        API[云函数: 业务逻辑]
        DB[(云数据库: JSON NoSQL)]
        Storage[云存储: 高清素材]
        Trigger[定时任务]
    end

    Buyer -->|1. 获取商品/故事| API
    Buyer -->|2. 加载图片/视频| Storage
    Seller -->|3. 一键上传| API
    
    API -->|读写| DB
    API -->|管理| Storage
```

---

## 3. 数据库设计 (Database Design)

### 3.1 核心集合 (Collections)

| 集合名称 | 说明 | 关键特性 |
| :--- | :--- | :--- |
| `products` | 商品信息 | 支持 **Story (图文)** 和 **SKU (多规格)** 结构 |
| `orders` | 订单信息 | 包含 SKU 快照和物流追踪 |
| `users` | 用户档案 | 区分买家/卖家，包含果农认证信息 |

### 3.2 Schema 详解

#### 3.2.1 Products Collection (`products`)

适配“故事+规格”模式。

```json
{
  "_id": "string",
  "_openid": "string (卖家OpenID)",
  "title": "string (商品标题)",
  "subTitle": "string (副标题/Slogan)",
  
  // 核心：多规格支持 (SKU)
  "skus": [
    {
      "skuId": "string (唯一标识)",
      "name": "string (如: 5斤家庭装)",
      "price": "number (分)",
      "stock": "number (库存)",
      "image": "string (规格特定图, 可选)"
    }
  ],
  
  // 核心：故事模式 (Story Mode)
  "story": {
    "coverVideo": "string (首屏视频URL)",
    "coverImage": "string (首屏海报URL)",
    "content": [
      {
        "type": "string ('image' | 'text' | 'video')",
        "value": "string (文本内容或媒体URL)"
      }
    ]
  },

  "category": "string",
  "origin": "string (产地)",
  "status": "string ('on_shelf' | 'off_shelf')",
  "publishTime": "date",
  "updatedTime": "date"
}
```

#### 3.2.2 Orders Collection (`orders`)

```json
{
  "_id": "string",
  "_openid": "string (买家OpenID)",
  "sellerOpenId": "string",
  
  // 商品快照 (Snapshot)
  "productSnapshot": {
    "productId": "string",
    "title": "string",
    "skuId": "string",
    "skuName": "string (如: 5斤家庭装)",
    "price": "number (下单时单价)",
    "image": "string"
  },
  
  "quantity": "number",
  "totalAmount": "number (实付金额)",
  "status": "string ('pending_pay' | 'paid' | 'shipped' | 'completed')",
  
  "shippingInfo": {
    "name": "string",
    "phone": "string",
    "province": "string",
    "city": "string",
    "address": "string",
    "trackingNumber": "string (快递单号)"
  },
  
  "createdAt": "date",
  "payTime": "date"
}
```

---

## 4. API 接口规范 (API Specifications)

### 4.1 果农端接口

#### `product-quick-publish` (极速发布)
*   **功能**: 果农仅上传图片和价格，后端自动组装数据。
*   **入参**:
    ```json
    {
      "price": 5800,
      "stock": 500,
      "images": ["cloud://..."]
    }
    ```
*   **逻辑**:
    1.  接收基础参数。
    2.  **自动生成**: 
        *   `title`: "【产地直发】新鲜现摘当季水果" (默认模版)
        *   `skus`: 创建一个默认 SKU，使用传入的价格和库存。
        *   `story`: 将传入的图片自动构建为简单的图文故事结构。
    3.  存入数据库，状态默认为 `on_shelf`。

### 4.2 消费者端接口

#### `product-get-detail`
*   **功能**: 获取商品详情（包含故事和规格）。
*   **入参**: `{ "productId": "xxx" }`
*   **出参**: 返回完整的 `product` 文档，前端据此渲染“沉浸式页面”。

#### `order-create`
*   **功能**: 创建订单（支持 SKU）。
*   **入参**:
    ```json
    {
      "productId": "xxx",
      "skuId": "sku_123", // 必传
      "quantity": 1,
      "address": { ... }
    }
    ```
*   **逻辑**:
    1.  开启数据库事务 (Transaction)。
    2.  读取 `products` 表，找到对应 `skuId`。
    3.  检查 `skus.stock >= quantity`。
    4.  **原子扣减**: `inc('skus.$.stock', -quantity)`。
    5.  创建订单记录。
    6.  提交事务。

---

## 5. 核心业务流程 (Core Business Flows)

### 5.1 极速发布流程 (Seller)
1.  **拍照**: 果农拍摄 3-5 张果园照片。
2.  **填数**: 输入“58”元，“1000”斤。
3.  **发布**: 点击大按钮。
4.  **后台处理**: 云函数 `product-quick-publish` 自动生成标题、SKU 结构和故事板。
5.  **结果**: 商品立即上架，消费者可见。

### 5.2 沉浸式购买流程 (Buyer)
1.  **进店**: 看到全屏视频/大图（Story Mode）。
2.  **浏览**: 下滑查看种植故事。
3.  **选购**: 点击底部“立即尝鲜”，弹出 SKU 选择面板（5斤/10斤）。
4.  **下单**: 选中规格 -> 微信支付。

---

## 6. UI/UX 技术实现 (UI/UX Technical Implementation)

### 6.1 样式框架
*   **CSS 变量**: 定义全局主题色。
    ```css
    page {
      --primary-color: #FFA500; /* 鲜果橙 */
      --secondary-color: #4CAF50; /* 自然绿 */
      --card-radius: 16px;
    }
    ```

### 6.2 关键组件
*   **`hero-video`**: 首页首屏全宽视频组件，静音自动播放。
*   **`sku-selector`**: 底部弹出的规格选择器 (ActionSheet)，支持价格动态变化。
*   **`story-board`**: 解析 `product.story` 数据，动态渲染图片/文本流。

