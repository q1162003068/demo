# demo

一个最小可运行的分布式项目骨架，采用单仓多服务（monorepo）结构，包含：

- `apps/api-gateway`：API 网关
- `services/user-service`：用户服务
- `services/order-service`：订单服务
- `services/inventory-service`：库存服务
- `packages/shared`：共享工具库
- `deploy/docker-compose.yml`：容器编排示例

## 项目结构

```text
.
├── apps/
│   └── api-gateway/
├── services/
│   ├── user-service/
│   ├── order-service/
│   └── inventory-service/
├── packages/
│   └── shared/
├── scripts/
├── deploy/
└── docs/
```

## 快速开始

### 1. 安装工作区依赖

```bash
npm install
```

### 2. 本地启动全部服务

```bash
npm run start:all
```

默认端口：

- `3000` - API Gateway
- `3001` - User Service
- `3002` - Order Service
- `3003` - Inventory Service

### 3. 健康检查

```bash
npm run healthcheck
```

## 示例接口

### 网关健康检查

```bash
curl http://127.0.0.1:3000/health
```

### 通过网关访问用户服务

```bash
curl http://127.0.0.1:3000/api/users
```

### 通过网关访问订单服务

```bash
curl http://127.0.0.1:3000/api/orders
```

### 通过网关访问库存服务

```bash
curl http://127.0.0.1:3000/api/inventory
```

### 新增一个用户

```bash
curl -X POST http://127.0.0.1:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"David","role":"developer"}'
```

## Docker Compose 启动

```bash
docker compose -f deploy/docker-compose.yml up --build
```

## 后续建议

- 接入独立数据库
- 增加配置中心与服务发现
- 引入消息队列做异步解耦
- 接入日志、指标和链路追踪
- 增加测试与 CI/CD