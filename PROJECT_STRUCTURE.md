# 📁 项目结构说明

```
ql-algorithm-code/
│
├── 📂 algorithms/                    # 算法实现目录
│   ├── _template.js                  # 算法文件模板
│   ├── array/                        # 数组算法
│   │   └── (等待添加)
│   ├── string/                       # 字符串算法
│   │   ├── longestSubstringWithoutRepeating.js  # 最长无重复子串
│   │   └── reverseString.js                     # 反转字符串
│   ├── dynamic-programming/          # 动态规划
│   ├── tree/                         # 树算法
│   ├── graph/                        # 图算法
│   ├── sorting/                      # 排序算法
│   ├── searching/                    # 搜索算法
│   ├── math/                         # 数学算法
│   └── other/                        # 其他算法
│
├── 📂 tests/                         # 测试文件目录
│   ├── _template.test.js             # 测试文件模板
│   └── string/                       # 字符串算法测试
│       ├── longestSubstringWithoutRepeating.test.js
│       └── reverseString.test.js
│
├── 📂 codesBrowser/                  # 浏览器可视化演示
│   ├── longNotRepeatString/          # 最长无重复子串演示
│   │   ├── index.html                # 演示页面
│   │   └── longNotRepeatString.js    # 浏览器版本算法
│   └── reverseString/                # 反转字符串演示
│       ├── index.html
│       └── reverseString.js
│
├── 📂 scripts/                       # 工具脚本
│   └── createAlgorithm.js            # 快速创建算法文件脚本
│
├── 📂 utils/                         # 通用工具函数
│   └── (等待添加)
│
├── 📄 package.json                   # 项目配置和依赖
├── 📄 jest.config.js                 # Jest 测试配置
├── 📄 .gitignore                     # Git 忽略文件配置
├── 📄 README.md                      # 项目说明文档
└── 📄 QUICKSTART.md                  # 快速开始指南
```

---

## 🗂️ 目录说明

### 1. `algorithms/` - 算法实现

**用途**: 存放所有算法的实现代码

**组织方式**: 按算法类型分类
- `array/` - 数组相关算法（如 Two Sum、3Sum）
- `string/` - 字符串相关算法（如最长子串、反转字符串）
- `tree/` - 树相关算法（如遍历、最大深度）
- `graph/` - 图相关算法（如最短路径、拓扑排序）
- `sorting/` - 排序算法（如快排、归并排序）
- `searching/` - 搜索算法（如二分查找、BFS、DFS）
- `dynamic-programming/` - 动态规划
- `math/` - 数学算法
- `other/` - 其他类型

**文件命名**: 使用驼峰命名法
- ✅ `longestSubstringWithoutRepeating.js`
- ✅ `twoSum.js`
- ✅ `maxDepth.js`

**文件结构**:
```javascript
/**
 * 算法名称
 * LeetCode #[题号] - [英文标题]
 * 
 * @param {type} paramName - 参数说明
 * @return {type} 返回值说明
 * 
 * @example
 * yourFunction(input) // returns expected
 * 
 * 时间复杂度: O(n)
 * 空间复杂度: O(n)
 */
function yourFunction(params) {
    // 算法实现
    return result;
}

// 导出函数（必须）
if (typeof module !== 'undefined' && module.exports) {
    module.exports = yourFunction;
}
```

---

### 2. `tests/` - 测试文件

**用途**: 为每个算法编写单元测试

**组织方式**: 与 `algorithms/` 目录结构对应

**文件命名**: `算法名称.test.js`

**测试覆盖**:
- ✅ 基础功能测试
- ✅ 边界情况测试（空值、单元素、极值）
- ✅ 特殊字符/数据测试
- ✅ 复杂场景测试

**文件结构**:
```javascript
const yourFunction = require('../../algorithms/category/yourFunction');

describe('算法名称 - LeetCode #[题号]', () => {
    // 基础测试
    test('应该处理正常情况', () => {
        expect(yourFunction(input)).toBe(expected);
    });

    // 边界情况
    test('应该处理空值', () => {
        expect(yourFunction('')).toBe(expected);
    });

    // 更多测试...
});
```

---

### 3. `codesBrowser/` - 浏览器演示

**用途**: 提供可视化的算法测试界面

**组织方式**: 每个算法一个文件夹

**包含文件**:
- `index.html` - 演示页面（包含 UI 和交互逻辑）
- `算法名称.js` - 浏览器版本的算法实现

**功能特性**:
- 📥 输入框 - 输入测试数据
- 🔘 计算按钮 - 触发算法执行
- 📊 结果展示 - 显示算法输出
- 💡 示例按钮 - 快速测试典型案例
- ⌨️ 回车键支持 - 提升用户体验

---

### 4. `scripts/` - 工具脚本

**createAlgorithm.js** - 快速创建算法文件

**用法**:
```bash
node scripts/createAlgorithm.js [算法名称] [分类]
# 或
pnpm new [算法名称] [分类]
```

**自动创建**:
1. 算法文件 - `algorithms/[分类]/[算法名称].js`
2. 测试文件 - `tests/[分类]/[算法名称].test.js`
3. 浏览器演示 - `codesBrowser/[算法名称]/`

---

### 5. `utils/` - 工具函数

**用途**: 存放通用的辅助函数

**示例**:
- 数组工具函数
- 字符串工具函数
- 数学计算工具
- 树/图节点定义

---

## ⚙️ 配置文件

### `package.json`
- 项目元信息
- NPM 脚本命令
- 依赖管理

**主要命令**:
```bash
pnpm test           # 运行测试
pnpm test:watch     # 监听模式
pnpm test:coverage  # 覆盖率报告
pnpm new            # 创建新算法
```

### `jest.config.js`
- Jest 测试框架配置
- 测试文件匹配规则
- 覆盖率阈值设置
- 测试环境配置

### `.gitignore`
- 忽略 node_modules
- 忽略覆盖率报告
- 忽略 IDE 配置文件
- 忽略系统文件

---

## 🔄 工作流程

### 添加新算法的完整流程

```
1. 创建算法文件
   ↓
   algorithms/category/algorithm.js
   
2. 编写算法实现
   ↓
   添加注释、类型说明、复杂度分析
   
3. 创建测试文件
   ↓
   tests/category/algorithm.test.js
   
4. 编写测试用例
   ↓
   基础测试 + 边界测试 + 特殊测试
   
5. 运行测试
   ↓
   pnpm test
   
6. （可选）创建浏览器演示
   ↓
   codesBrowser/algorithm/
   
7. 提交代码
   ↓
   git add .
   git commit -m "feat: add algorithm name"
```

---

## 📊 测试策略

### 测试金字塔

```
        /\
       /  \  E2E Tests (浏览器演示)
      /----\
     /      \
    / Integration Tests
   /----------------\
  /                  \
 /    Unit Tests      \  ← 主要使用 Jest
/______________________\
```

### 测试优先级

1. **单元测试** (必须) - 使用 Jest
2. **浏览器演示** (推荐) - 可视化验证
3. **性能测试** (可选) - 大数据量测试

---

## 🎯 最佳实践

### 1. 代码组织
- ✅ 每个算法独立文件
- ✅ 清晰的注释和文档
- ✅ 标注时间/空间复杂度
- ✅ 提供使用示例

### 2. 测试编写
- ✅ 覆盖正常情况
- ✅ 覆盖边界情况
- ✅ 覆盖异常情况
- ✅ 测试描述清晰

### 3. 命名规范
- ✅ 算法文件：驼峰命名
- ✅ 测试文件：`算法名.test.js`
- ✅ 函数名：清晰表达功能
- ✅ 变量名：语义化

### 4. 提交规范
- ✅ `feat: add twoSum algorithm`
- ✅ `test: add tests for reverseString`
- ✅ `fix: fix edge case in longestSubstring`
- ✅ `docs: update README`

---

## 🚀 扩展建议

未来可以考虑添加：

1. **性能测试** - 大数据量下的性能对比
2. **算法对比** - 同一问题的不同解法
3. **可视化** - 算法执行过程的动画演示
4. **文档生成** - 自动生成算法文档
5. **CI/CD** - 自动化测试和部署

---

Happy Coding! 🎉
