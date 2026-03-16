# BotClab Backend 项目信息

## 项目基本信息

- **项目名称**: BotClab Backend
- **项目前缀**: botCollab
- **项目描述**: BotClab Backend - NestJS + TypeScript backend service for bot collaboration platform
- **GitHub URL**: 待配置（需要 GitHub 认证）

## 技术栈

- **框架**: NestJS 10.x
- **语言**: TypeScript
- **数据库**: PostgreSQL
- **缓存**: Redis
- **API 文档**: Swagger/OpenAPI
- **代码质量**: ESLint + Prettier
- **ORM**: TypeORM
- **验证**: class-validator + class-transformer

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

## 数据库配置

### PostgreSQL

- **主机**: localhost
- **端口**: 5432
- **用户名**: postgres
- **数据库名**: botcollab

### Redis

- **主机**: localhost
- **端口**: 6379
- **数据库**: 0

## API 端点

### Users Module
- `GET /api/users` - 获取所有用户
- `GET /api/users/:id` - 获取指定用户

### Bots Module
- `GET /api/bots` - 获取所有 Bot
- `GET /api/bots/:id` - 获取指定 Bot

### Conversations Module
- `GET /api/conversations` - 获取所有对话
- `GET /api/conversations/:id` - 获取指定对话

### Messages Module
- `GET /api/messages` - 获取所有消息
- `GET /api/messages/:id` - 获取指定消息

## 开发命令

```bash
# 安装依赖
npm install

# 开发模式
npm run start:dev

# 生产模式
npm run build && npm run start:prod

# 代码格式化
npm run format

# 代码检查
npm run lint

# 运行测试
npm run test

# 测试覆盖率
npm run test:cov
```

## Swagger 文档

启动项目后访问：http://localhost:3000/api/docs

## 环境变量

主要环境变量：
- `NEST_APP_PORT`: 应用端口（默认: 3000）
- `DATABASE_HOST`: PostgreSQL 主机
- `DATABASE_PORT`: PostgreSQL 端口
- `DATABASE_USERNAME`: PostgreSQL 用户名
- `DATABASE_PASSWORD`: PostgreSQL 密码
- `DATABASE_NAME`: PostgreSQL 数据库名
- `REDIS_HOST`: Redis 主机
- `REDIS_PORT`: Redis 端口
- `JWT_SECRET`: JWT 密钥
- `JWT_EXPIRES_IN`: JWT 过期时间
- `SWAGGER_ENABLED`: 是否启用 Swagger

## 下一步

1. 配置 GitHub 认证并创建 GitHub 仓库
2. 配置 PostgreSQL 和 Redis 连接
3. 开发认证模块（JWT 认证）
4. 添加 API 权限控制（Guards）
5. 添加单元测试和集成测试
6. 配置 CI/CD 流程
7. 部署到生产环境

## 注意事项

- 开发环境默认启用数据库自动同步（`DATABASE_SYNCHRONIZE=true`），生产环境应设置为 `false`
- JWT 密钥需要在生产环境中修改为强密钥
- 建议使用环境变量管理敏感信息
- 需要配置适当的数据库备份策略
