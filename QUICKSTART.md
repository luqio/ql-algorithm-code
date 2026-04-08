# 🚀 快速开始指南

## 项目已配置完成！

你的算法练习项目已经设置好了，包含以下功能：

### ✅ 已完成配置

1. **Jest 测试框架** - 18 个测试用例全部通过
2. **浏览器可视化演示** - 可直接在浏览器中测试算法
3. **项目结构** - 按算法分类组织（字符串、数组、树等）
4. **自动化脚本** - 一键创建新算法文件
5. **代码模板** - 算法和测试文件的标准模板

---

## 📖 使用方法

### 1️⃣ 运行测试

```bash
# 运行所有测试
pnpm test

# 监听模式（文件变化时自动重新测试）
pnpm test:watch

# 生成测试覆盖率报告
pnpm test:coverage
```

### 2️⃣ 浏览器测试

```bash
# 打开最长无重复子串的浏览器演示
open codesBrowser/longNotRepeatString/index.html

# 打开反转字符串的浏览器演示
open codesBrowser/reverseString/index.html
```

### 3️⃣ 添加新算法

#### 方法一：使用自动化脚本（推荐）

```bash
# 用法: pnpm new [算法名称] [分类]
pnpm new twoSum array
pnpm new binarySearch searching
pnpm new maxDepth tree
```

脚本会自动创建：
- ✅ 算法文件：`algorithms/[分类]/[算法名称].js`
- ✅ 测试文件：`tests/[分类]/[算法名称].test.js`
- ✅ 浏览器演示：`codesBrowser/[算法名称]/`

#### 方法二：手动创建

1. 在 `algorithms/` 对应分类下创建算法文件
2. 在 `tests/` 对应分类下创建测试文件
3. （可选）在 `codesBrowser/` 创建浏览器演示

---

## 📝 当前可用算法

### 字符串算法

| 算法 | LeetCode | 测试用例 | 浏览器演示 |
|------|----------|----------|------------|
| 最长无重复字符子串 | #3 | ✅ 12个 | ✅ 可用 |
| 反转字符串 | #344 | ✅ 6个 | ✅ 可用 |

---

## 🎯 示例：添加一个新算法

让我们添加 "Two Sum" 算法作为示例：

### 步骤 1: 创建算法文件

```bash
pnpm new twoSum array
```

### 步骤 2: 编辑算法实现

编辑 `algorithms/array/twoSum.js`：

```javascript
/**
 * Two Sum
 * LeetCode #1 - Two Sum
 * 
 * @param {number[]} nums - 数字数组
 * @param {number} target - 目标值
 * @return {number[]} 两个数的索引
 */
function twoSum(nums, target) {
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        
        map.set(nums[i], i);
    }
    
    return [];
}

if (typeof module !== 'undefined' && module.exports) {
    module.exports = twoSum;
}
```

### 步骤 3: 编辑测试文件

编辑 `tests/array/twoSum.test.js`：

```javascript
const twoSum = require('../../algorithms/array/twoSum');

describe('Two Sum - LeetCode #1', () => {
    test('应该找到 [2,7,11,15] 中和为 9 的两个数', () => {
        expect(twoSum([2, 7, 11, 15], 9)).toEqual([0, 1]);
    });

    test('应该找到 [3,2,4] 中和为 6 的两个数', () => {
        expect(twoSum([3, 2, 4], 6)).toEqual([1, 2]);
    });

    test('应该处理负数', () => {
        expect(twoSum([-1, -2, -3, -4, -5], -8)).toEqual([2, 4]);
    });
});
```

### 步骤 4: 运行测试

```bash
pnpm test
```

### 步骤 5: 浏览器测试

打开 `codesBrowser/twoSum/index.html` 进行可视化测试。

---

## 💡 提示

### 测试技巧

```bash
# 只运行特定测试文件
pnpm test tests/string/longestSubstringWithoutRepeating.test.js

# 运行特定测试用例
pnpm test -- -t "应该处理空字符串"

# 查看详细的测试输出
pnpm test -- --verbose
```

### 浏览器演示技巧

- 在浏览器中可以直接输入测试数据
- 点击按钮查看算法执行结果
- 适合演示和快速验证

### 代码组织

- 每个算法独立文件
- 测试文件与算法文件对应
- 按算法分类组织（string、array、tree 等）

---

## 🎉 开始练习吧！

你现在可以：

1. ✅ 运行现有测试查看效果
2. ✅ 打开浏览器演示进行可视化测试
3. ✅ 使用 `pnpm new` 创建新算法
4. ✅ 开始刷 LeetCode 题目！

祝你算法学习顺利！🚀
