# 🔢 算法练习项目

一个用于算法练习和测试的项目，支持 **Jest 单元测试** 和 **浏览器可视化交互**。

## 📁 项目结构

```
ql-algorithm-code/
├── algorithms/              # 算法实现目录
│   ├── array/              # 数组相关算法
│   ├── string/             # 字符串相关算法
│   │   └── longestSubstringWithoutRepeating.js
│   ├── dynamic-programming/ # 动态规划算法
│   ├── tree/               # 树相关算法
│   ├── graph/              # 图相关算法
│   ├── sorting/            # 排序算法
│   ├── searching/          # 搜索算法
│   ├── math/               # 数学算法
│   └── other/              # 其他算法
├── tests/                  # 测试文件目录
│   └── string/
│       └── longestSubstringWithoutRepeating.test.js
├── codesBrowser/           # 浏览器可视化演示
│   └── longNotRepeatString/
│       ├── index.html
│       └── longNotRepeatString.js
├── utils/                  # 工具函数
├── package.json
├── jest.config.js          # Jest 配置
└── README.md
```

## 🚀 快速开始

### 1. 安装依赖

```bash
pnpm install
```

### 2. 运行测试

```bash
# 运行所有测试
pnpm test

# 监听模式（文件变化时自动重新测试）
pnpm test:watch

# 生成测试覆盖率报告
pnpm test:coverage
```

### 3. 浏览器可视化测试

直接在浏览器中打开 HTML 文件：

```bash
# macOS
open codesBrowser/longNotRepeatString/index.html

# 或使用任意浏览器
open -a "Google Chrome" codesBrowser/longNotRepeatString/index.html
```

## 📝 如何添加新算法

### 步骤 1: 创建算法文件

在对应的算法分类目录下创建文件，例如：

```javascript
// algorithms/string/reverseString.js

/**
 * 反转字符串
 * @param {string} s - 输入字符串
 * @return {string} 反转后的字符串
 */
function reverseString(s) {
    return s.split('').reverse().join('');
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = reverseString;
}
```

### 步骤 2: 创建测试文件

在 `tests` 对应目录下创建测试文件：

```javascript
// tests/string/reverseString.test.js

const reverseString = require('../../algorithms/string/reverseString');

describe('Reverse String', () => {
    test('should reverse "hello" to "olleh"', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    test('should handle empty string', () => {
        expect(reverseString('')).toBe('');
    });

    test('should handle single character', () => {
        expect(reverseString('a')).toBe('a');
    });
});
```

### 步骤 3: （可选）创建浏览器演示

在 `codesBrowser` 目录下创建交互式演示页面。

## 🧪 测试规范

### 测试文件命名

- 测试文件命名格式：`算法名称.test.js`
- 放在 `tests/` 对应分类目录下

### 测试用例编写

```javascript
describe('算法名称', () => {
    // 基础功能测试
    test('应该处理正常情况', () => {
        expect(yourFunction(input)).toBe(expected);
    });

    // 边界情况测试
    test('应该处理空值', () => {
        expect(yourFunction('')).toBe(expected);
    });

    // 特殊字符测试
    test('应该处理特殊字符', () => {
        expect(yourFunction('!@#$')).toBe(expected);
    });
});
```

## 🌐 浏览器演示规范

浏览器演示页面应包含：

1. **输入框** - 用于输入测试数据
2. **计算按钮** - 触发算法执行
3. **结果展示区** - 显示算法输出
4. **示例快捷按钮** - 快速测试典型案例

参考 `codesBrowser/longNotRepeatString/index.html` 的实现。

## 📊 当前算法列表

### 字符串算法

- ✅ **最长无重复字符子串** (`longestSubstringWithoutRepeating`)
  - LeetCode #3
  - 测试用例：11 个
  - 浏览器演示：可用

## 🛠 技术栈

- **Node.js** - JavaScript 运行环境
- **Jest** - 单元测试框架
- **pnpm** - 包管理工具
- **HTML/CSS/JS** - 浏览器可视化演示

## 💡 使用技巧

### 1. 测试单个文件

```bash
pnpm test tests/string/longestSubstringWithoutRepeating.test.js
```

### 2. 查看测试覆盖率详情

```bash
pnpm test:coverage
# 然后打开 coverage/lcov-report/index.html 查看详细报告
```

### 3. 调试算法

在算法文件中添加 `console.log`，然后运行测试查看输出：

```bash
pnpm test -- --verbose
```

## 📚 参考资源

- [LeetCode 官网](https://leetcode.com/)
- [Jest 文档](https://jestjs.io/docs/getting-started)
- [算法可视化](https://visualgo.net/)

## 🤝 贡献

欢迎添加更多算法实现和测试用例！

---

Happy Coding! 🎉
