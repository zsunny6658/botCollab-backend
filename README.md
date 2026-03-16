# BotClab Backend

BotClab Backend 是一个基于 NestJS + TypeScript 的后端服务，为 Bot 协作平台提供 API 支持。

## 技术栈

- **框架**: NestJS 10.x
- **语言**: TypeScript
- **数据库**: PostgreSQL
- **缓存**: Redis
- **API 文档**: Swagger/OpenAPI
- **代码质量**: ESLint + Prettier

## 项目结构

```
botCollab-backend/
├── src/
│   ├── modules/
│   │   ├── auth/          # 认证模块（待开发）
│   │   ├── bots/          # Bot 管理
│   │   ├── users/         # 用户管理
│   │   ├── conversations/ # 对话管理
│   │   └── messages/      # 消息管理
│   ├── common/            # 通用模块
│   │   ├── decorators/    # 装饰器
│   │   ├── filters/       # 过滤器
│   │   ├── guards/        # 守卫
│   │   ├── interceptors/  # 拦截器
│   │   ├── pipes/         # 管道
│   │   └── utils/         # 工具函数
│   └── config/            # 配置文件
├── test/                  # 测试文件
├── .env                   # 环境变量
├── .eslintrc.js           # ESLint 配置
├── .prettierrc            # Prettier 配置
├── nest-cli.json          # NestJS 配置
├── package.json           # 项目依赖
├── tsconfig.json          # TypeScript 配置
└── README.md              # 项目说明
```

## 快速开始

### 环境要求

- Node.js >= 18.x
- PostgreSQL >= 14.x
- Redis >= 6.x

### 安装依赖

```bash
npm install
```

### 配置环境变量

复制 `.env.example` 为 `.env` 并配置：

```bash
cp .env.example .env
```

`.env` 示例：

```env
# 应用配置
NEST_APP_PORT=3000
NEST_APP_HOST=0.0.0.0

# 数据库配置
DATABASE_HOST=localhost
DATABASE_PORT=5432
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your-password
DATABASE_NAME=botcollab
DATABASE_SYNCHRONIZE=true

# Redis 配置
REDIS_HOST=localhost
REDIS_PORT=6379
REDIS_PASSWORD=
REDIS_DB=0

# JWT 配置
JWT_SECRET=your-secret-key-change-in-production
JWT_EXPIRES_IN=7d

# Swagger 配置
SWAGGER_ENABLED=true
SWAGGER_TITLE=BotClab Backend API
SWAGGER_DESCRIPTION=API documentation for BotCollab backend service
SWAGGER_VERSION=1.0
```

### 数据库初始化

项目启动时会自动同步数据库结构（`DATABASE_SYNCHRONIZE=true`）。也可以手动执行：

```bash
npm run build
npm run start:dev
```

### 运行项目

```bash
# 开发模式
npm run start:dev

# 生产模式
npm run build
npm run start:prod
```

### API 文档

启动项目后访问：http://localhost:3000/api/docs

## 开发命令

```bash
# 构建项目
npm run build

# 代码格式化
npm run format

# 代码检查
npm run lint

# 运行测试
npm run test

# 运行测试覆盖率
npm run test:cov

# 启动开发服务器
npm run start:dev

# 启动生产服务器
npm run start:prod
```

## 模块说明

### Users Module

用户管理模块，提供用户 CRUD 操作。

**API 端点:**
- `GET /api/users` - 获取所有用户
- `GET /api/users/:id` - 获取指定用户

### Bots Module

Bot 管理模块，提供 Bot CRUD 操作。

**API 端点:**
- `GET /api/bots` - 获取所有 Bot
- `GET /api/bots/:id` - 获取指定 Bot

### Conversations Module

对话管理模块，提供对话 CRUD 操作。

**API 端点:**
- `GET /api/conversations` - 获取所有对话
- `GET /api/conversations/:id` - 获取指定对话

### Messages Module

消息管理模块，提供消息 CRUD 操作。

**API 端点:**
- `GET /api/messages` - 获取所有消息
- `GET /api/messages/:id` - 获取指定消息

## 数据库表结构

### users

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| username | String | 用户名（唯一） |
| password | String | 密码 |
| email | String | 邮箱（可选） |
| avatar | String | 头像 URL（可选） |
| createdAt | DateTime | 创建时间 |
| updatedAt | DateTime | 更新时间 |

### bots

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| name | String | Bot 名称 |
| description | String | Bot 描述 |
| avatar | String | 头像 URL（可选） |
| config | String | Bot 配置（JSON） |
| status | String | 状态 |
| ownerId | UUID | 所有者 ID |
| createdAt | DateTime | 创建时间 |
| updatedAt | DateTime | 更新时间 |

### conversations

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| title | String | 对话标题 |
| description | String | 对话描述（可选） |
| type | String | 对话类型 |
| metadata | String | 元数据（JSON） |
| ownerId | UUID | 所有者 ID |
| createdAt | DateTime | 创建时间 |
| updatedAt | DateTime | 更新时间 |

### messages

| 字段 | 类型 | 说明 |
|------|------|------|
| id | UUID | 主键 |
| content | String | 消息内容 |
| type | String | 消息类型 |
| metadata | String | 元数据（JSON） |
| senderId | UUID | 发送者 ID |
| botId | UUID | Bot ID |
| conversationId | UUID | 对话 ID |
| createdAt | DateTime | 创建时间 |

## 贡献指南

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 许可证

MIT License

## 联系方式

- 项目主页: [GitHub](https://github.com/your-username/botCollab-backend)
- 问题反馈: [Issues](https://github.com/your-username/botCollab-backend/issues)
