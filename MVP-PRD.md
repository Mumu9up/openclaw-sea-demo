# TradeContent Pro - MVP 需求文档

---

## 1. 产品概述

### 1.1 产品名称
TradeContent Pro

### 1.2 产品定位
面向小型贸易公司的 AI 营销内容生成工具，将粗糙的产品信息转化为专业的营销文案。

### 1.3 核心价值主张
- **省时**：几分钟生成专业营销内容，无需雇佣文案
- **专业**：AI 生成的内容符合 B2B 贸易场景
- **低成本**：相比雇佣营销人员，成本大幅降低

---

## 2. 目标用户

### 2.1 用户画像
- **身份**：小型贸易公司老板/业务员
- **规模**：1-10人团队
- **痛点**：
  - 英语不好，写不出专业的英文营销文案
  - 没时间研究 LinkedIn 内容策略
  - 开发信回复率低，不知道该怎么写
- **使用场景**：新产品上线、日常社媒运营、客户开发

### 2.2 用户需求
| 需求 | 优先级 | 说明 |
|------|--------|------|
| 快速生成卖点 | P0 | 提炼产品核心优势 |
| LinkedIn 内容 | P0 | B2B 社交平台营销 |
| 开发信模板 | P0 | 邮件获客 |
| 图片分析 | P1 | 上传产品图辅助生成 |
| 多语言支持 | P2 | 中英双语输出 |

---

## 3. 功能需求

### 3.1 MVP 功能清单

#### P0 - 核心功能（必须）

**1. 产品信息输入**
- 产品名称输入框
- 产品描述文本框（支持多行）
- 产品图片上传（最多3张，内存存储）

**2. AI 内容生成**
- 调用 Gemini 1.5 Pro API
- 生成三类内容：
  - Selling Points（5条核心卖点）
  - LinkedIn Post（150-200字，带hashtag）
  - Outreach Email（200-250字，含主题行）

**3. 结果展示**
- Tab 切换查看三种内容
- 一键复制功能
- 重新生成按钮

**4. 基础 UI**
- 响应式设计（PC + 移动端）
- 深色/浅色模式支持
- 加载状态提示

#### P1 - 增强功能（后续迭代）
- 内容历史记录（需用户系统）
- 自定义生成风格（正式/轻松/专业）
- 导出为 PDF/Word
- 批量生成（多个产品）

#### P2 - 高级功能（远期规划）
- 用户注册/登录
- 订阅付费系统
- API 接口开放
- 团队协作功能

---

## 4. 技术架构

### 4.1 技术栈
| 层级 | 技术 | 说明 |
|------|------|------|
| 前端 | Next.js 14 + TypeScript | App Router, 静态导出 |
| 样式 | Tailwind CSS + shadcn/ui | 响应式设计 |
| AI API | Google Gemini 1.5 Pro | 内容生成 + 图片理解 |
| 部署 | Cloudflare Pages | 全球 CDN, 免费额度 |
| 存储 | 无 | 纯内存处理，不存储数据 |

### 4.2 系统架构图
```
用户浏览器
    ↓
Cloudflare Pages (Next.js 静态站点)
    ↓
API Route (Serverless Function)
    ↓
Google Gemini 1.5 Pro API
```

### 4.3 数据流
1. 用户填写产品信息 + 上传图片（Base64 内存存储）
2. 点击生成，调用 `/api/generate`
3. API 构造 Prompt + 图片数据
4. 调用 Gemini API 生成内容
5. 解析返回的 JSON，返回给前端
6. 前端展示结果，支持复制

---

## 5. 界面设计

### 5.1 页面结构
```
┌─────────────────────────────────────────────┐
│  Header: Logo + 产品名称 + 副标题             │
├──────────────────┬──────────────────────────┤
│                  │                          │
│  输入区          │  输出区                   │
│  ─────────────   │  ─────────────────────   │
│  产品名称        │  [Selling Points] [LI] [E]│
│  [________]      │  ─────────────────────   │
│                  │                          │
│  产品描述        │  • 卖点1                  │
│  [            ]  │  • 卖点2                  │
│  [            ]  │  • 卖点3                  │
│                  │  • 卖点4                  │
│  上传图片        │  • 卖点5                  │
│  [📎 点击上传]   │                          │
│  [🖼️][🖼️]       │  [📋 复制全部]            │
│                  │                          │
│  [✨ 生成内容]   │  [🔄 重新生成]            │
│                  │                          │
├──────────────────┴──────────────────────────┤
│  Footer: Powered by Gemini 1.5 Pro          │
└─────────────────────────────────────────────┘
```

### 5.2 关键交互
- **生成按钮**：点击后显示 loading，禁用按钮
- **图片上传**：点击区域选择文件，预览缩略图，可删除
- **Tab 切换**：Selling Points / LinkedIn / Email
- **复制按钮**：点击后显示"Copied!" 2秒后恢复

---

## 6. API 设计

### 6.1 生成接口
```
POST /api/generate
```

**请求参数：**
```json
{
  "productName": "string, required",
  "productDescription": "string, required",
  "images": ["base64_string", "..."] // optional, max 3
}
```

**响应格式：**
```json
{
  "sellingPoints": ["point 1", "point 2", "point 3", "point 4", "point 5"],
  "linkedInPost": "string",
  "outreachEmail": "string"
}
```

### 6.2 AI Prompt 设计
```
You are a professional marketing copywriter specializing in B2B trading companies.

Given product information, create:
1. SELLING_POINTS: 5 compelling bullet points
2. LINKEDIN_POST: 150-200 words with 3-5 hashtags
3. OUTREACH_EMAIL: 200-250 words cold email template

Format as JSON with keys: sellingPoints, linkedInPost, outreachEmail
```

---

## 7. 项目计划

### 7.1 开发阶段

| 阶段 | 时间 | 任务 |
|------|------|------|
| Phase 1 | Day 1-2 | 项目搭建、UI 界面、基础组件 |
| Phase 2 | Day 3-4 | API 集成、AI 调用、图片处理 |
| Phase 3 | Day 5-6 | 测试优化、Bug 修复 |
| Phase 4 | Day 7 | Cloudflare 部署、上线 |

### 7.2 当前状态
✅ Phase 1-2 已完成（代码已开发完毕）
⏳ Phase 3-4 待进行（测试 + 部署）

---

## 8. 成本估算

### 8.1 开发成本
- 开发时间：已完成（约 4 小时）
- 人力成本：0（自主开发）

### 8.2 运营成本（月度）
| 项目 | 费用 | 说明 |
|------|------|------|
| Cloudflare Pages | $0 | 免费额度足够 |
| Gemini 1.5 Pro API | ~$10-50 | 按量计费，1K 次请求约 $3.5 |
| 域名（可选） | $10-15/年 | 自定义域名 |

### 8.3 收入预测（如添加付费）
- 定价：$9.9/月 或 $79/年
- 目标：100 付费用户 = $990/月

---

## 9. 风险与应对

| 风险 | 影响 | 应对措施 |
|------|------|----------|
| API 费用过高 | 中 | 设置用量限制，监控成本 |
| AI 生成质量不稳定 | 中 | 优化 Prompt，添加重试机制 |
| 用户增长缓慢 | 低 | 先免费获取反馈，再考虑变现 |
| 竞品出现 | 低 | 专注贸易细分场景，建立壁垒 |

---

## 10. 后续迭代方向

### V1.1（1-2 周后）
- [ ] 添加生成历史记录（localStorage）
- [ ] 支持自定义生成风格
- [ ] 添加使用统计

### V1.2（1 个月后）
- [ ] 用户注册/登录系统
- [ ] 订阅付费（Stripe/PayPal）
- [ ] 更多输出格式（Facebook、Instagram）

### V2.0（3 个月后）
- [ ] 批量产品导入（Excel/CSV）
- [ ] 团队协作功能
- [ ] 白标版本（OEM）

---

## 11. 附录

### 11.1 项目文件结构
```
trade-content-gen/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── generate/
│   │   │       └── route.ts    # API 路由
│   │   ├── page.tsx            # 主页面
│   │   ├── layout.tsx          # 根布局
│   │   └── globals.css         # 全局样式
│   ├── components/
│   │   └── ui/                 # shadcn/ui 组件
│   └── lib/
│       └── utils.ts            # 工具函数
├── .env.local.example          # 环境变量示例
├── next.config.mjs             # Next.js 配置
├── package.json
└── README.md
```

### 11.2 关键配置
- **Next.js**: 静态导出 (`output: 'export'`)
- **Cloudflare**: Build command `npm run build`, Output `dist`
- **API Key**: 存储在 Cloudflare Pages 环境变量中

---

**文档版本**: v1.0  
**最后更新**: 2026-03-23  
**状态**: MVP 开发完成，待测试部署
