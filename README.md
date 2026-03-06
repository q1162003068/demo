# demo

通用项目骨架，适合作为新项目的起点。

## 目录结构

```text
.
├── assets/            # 静态资源
├── config/            # 配置模板或环境配置
├── docs/              # 项目文档
├── examples/          # 示例代码或使用示例
├── scripts/           # 构建、部署、初始化脚本
├── src/               # 核心源码
│   ├── app/           # 应用层/业务入口
│   ├── core/          # 核心逻辑
│   └── utils/         # 通用工具
├── tests/             # 测试代码
│   ├── integration/   # 集成测试
│   └── unit/          # 单元测试
├── .editorconfig      # 基础编辑器规范
├── .env.example       # 环境变量示例
└── .gitignore         # Git 忽略规则
```

## 使用建议

- 将业务代码放在 `src/`
- 将测试代码放在 `tests/`
- 将脚本放在 `scripts/`
- 将说明文档放在 `docs/`
- 将环境变量从 `.env.example` 复制为 `.env` 后再修改

## 后续可扩展

根据你的实际技术栈，可以继续补充：

- `package.json` / `pnpm-workspace.yaml`
- `pyproject.toml` / `requirements.txt`
- `Dockerfile`
- `Makefile`
- CI 配置（如 `.github/workflows/`）