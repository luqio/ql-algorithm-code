#!/usr/bin/env node

/**
 * 快速创建新算法文件的脚本
 * 用法: node scripts/createAlgorithm.js [算法名称] [分类]
 * 例如: node scripts/createAlgorithm.js twoSum array
 */

const fs = require('fs');
const path = require('path');

const algorithmName = process.argv[2];
const category = process.argv[3] || 'other';

if (!algorithmName) {
    console.error('❌ 请提供算法名称');
    console.log('用法: node scripts/createAlgorithm.js [算法名称] [分类]');
    console.log('例如: node scripts/createAlgorithm.js twoSum array');
    process.exit(1);
}

const algorithmsDir = path.join(__dirname, '..', 'algorithms', category);
const testsDir = path.join(__dirname, '..', 'tests', category);
const codesBrowserDir = path.join(__dirname, '..', 'codesBrowser', algorithmName);

// 确保目录存在
[algorithmsDir, testsDir].forEach(dir => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
});

// 驼峰转人类可读格式
const toHumanReadable = (str) => {
    return str
        .replace(/([A-Z])/g, ' $1')
        .replace(/^./, (str) => str.toUpperCase());
};

// 创建算法文件
const algorithmTemplate = `/**
 * ${toHumanReadable(algorithmName)}
 * LeetCode #[题号] - [英文标题]
 * 
 * @param {type} paramName - 参数说明
 * @return {type} 返回值说明
 * 
 * @example
 * ${algorithmName}(input) // returns expected
 * 
 * 时间复杂度: O(n)
 * 空间复杂度: O(n)
 */
function ${algorithmName}(paramName) {
    // 在这里实现你的算法
    
    return result;
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = ${algorithmName};
}
`;

const algorithmPath = path.join(algorithmsDir, `${algorithmName}.js`);
fs.writeFileSync(algorithmPath, algorithmTemplate, 'utf8');
console.log(`✅ 创建算法文件: algorithms/${category}/${algorithmName}.js`);

// 创建测试文件
const testTemplate = `const ${algorithmName} = require('../../algorithms/${category}/${algorithmName}');

describe('${toHumanReadable(algorithmName)} - LeetCode #[题号]', () => {
    // 基础测试用例
    test('应该处理正常情况', () => {
        expect(${algorithmName}(input)).toBe(expected);
    });

    // 边界情况测试
    test('应该处理空值或极值', () => {
        expect(${algorithmName}(edgeCase)).toBe(expected);
    });

    // 更多测试用例...
});
`;

const testPath = path.join(testsDir, `${algorithmName}.test.js`);
fs.writeFileSync(testPath, testTemplate, 'utf8');
console.log(`✅ 创建测试文件: tests/${category}/${algorithmName}.test.js`);

// 创建浏览器演示目录和文件
if (!fs.existsSync(codesBrowserDir)) {
    fs.mkdirSync(codesBrowserDir, { recursive: true });
}

const htmlTemplate = `<!DOCTYPE html>
<html lang="zh-CN">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${toHumanReadable(algorithmName)}</title>
    <script src="./${algorithmName}.js"></script>
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            min-height: 100vh;
            display: flex;
            justify-content: center;
            align-items: center;
            padding: 20px;
        }
        
        .container {
            background: white;
            border-radius: 16px;
            box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
            padding: 40px;
            max-width: 600px;
            width: 100%;
        }
        
        h1 {
            color: #333;
            margin-bottom: 10px;
            font-size: 28px;
        }
        
        .description {
            color: #666;
            margin-bottom: 30px;
            line-height: 1.6;
            font-size: 14px;
        }
        
        .input-group {
            margin-bottom: 20px;
        }
        
        label {
            display: block;
            margin-bottom: 8px;
            color: #555;
            font-weight: 500;
        }
        
        input[type="text"] {
            width: 100%;
            padding: 12px 16px;
            border: 2px solid #e0e0e0;
            border-radius: 8px;
            font-size: 16px;
            transition: border-color 0.3s;
        }
        
        input[type="text"]:focus {
            outline: none;
            border-color: #667eea;
        }
        
        button {
            width: 100%;
            padding: 14px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 600;
            cursor: pointer;
            transition: transform 0.2s, box-shadow 0.2s;
        }
        
        button:hover {
            transform: translateY(-2px);
            box-shadow: 0 10px 20px rgba(102, 126, 234, 0.3);
        }
        
        button:active {
            transform: translateY(0);
        }
        
        .result {
            margin-top: 30px;
            padding: 20px;
            background: #f8f9fa;
            border-radius: 8px;
            display: none;
        }
        
        .result.show {
            display: block;
        }
        
        .result-title {
            color: #333;
            font-weight: 600;
            margin-bottom: 10px;
            font-size: 18px;
        }
        
        .result-value {
            color: #667eea;
            font-size: 36px;
            font-weight: bold;
            margin: 10px 0;
        }
        
        .result-detail {
            color: #666;
            line-height: 1.6;
            margin-top: 10px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h1>🔍 ${toHumanReadable(algorithmName)}</h1>
        <div class="description">
            算法描述待完善...
        </div>
        
        <div class="input-group">
            <label for="inputValue">输入：</label>
            <input 
                type="text" 
                id="inputValue" 
                placeholder="请输入测试数据"
            >
        </div>
        
        <button onclick="calculate()">计算</button>
        
        <div class="result" id="result">
            <div class="result-title">📊 计算结果</div>
            <div class="result-value" id="resultValue">0</div>
            <div class="result-detail" id="resultDetail"></div>
        </div>
    </div>
    
    <script>
        function calculate() {
            const input = document.getElementById('inputValue').value;
            const resultDiv = document.getElementById('result');
            const resultValue = document.getElementById('resultValue');
            const resultDetail = document.getElementById('resultDetail');
            
            if (!input) {
                alert('请输入数据！');
                return;
            }
            
            // TODO: 根据实际需要修改调用方式
            const result = ${algorithmName}(input);
            
            resultValue.textContent = result;
            resultDetail.innerHTML = \`
                <strong>输入:</strong> "\${input}"<br>
                <strong>结果:</strong> \${result}
            \`;
            
            resultDiv.classList.add('show');
        }
        
        // 支持回车键计算
        document.getElementById('inputValue').addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                calculate();
            }
        });
    </script>
</body>
</html>
`;

const jsTemplate = `/**
 * ${toHumanReadable(algorithmName)}
 * @param {*} input - 输入数据
 * @return {*} 结果
 */
function ${algorithmName}(input) {
    // 实现算法逻辑
    // 注意：浏览器版本需要独立实现，或使用与 Node.js 版本相同的代码
    
    return result;
}
`;

const htmlPath = path.join(codesBrowserDir, 'index.html');
const jsPath = path.join(codesBrowserDir, `${algorithmName}.js`);

fs.writeFileSync(htmlPath, htmlTemplate, 'utf8');
fs.writeFileSync(jsPath, jsTemplate, 'utf8');
console.log(`✅ 创建浏览器演示: codesBrowser/${algorithmName}/`);

console.log('\n🎉 创建完成！');
console.log(`\n下一步：`);
console.log(`1. 编辑 algorithms/${category}/${algorithmName}.js 实现算法`);
console.log(`2. 编辑 tests/${category}/${algorithmName}.test.js 添加测试用例`);
console.log(`3. 运行测试: pnpm test`);
console.log(`4. 浏览器测试: open codesBrowser/${algorithmName}/index.html`);
