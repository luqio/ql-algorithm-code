module.exports = {
    // 测试文件匹配模式
    testMatch: [
        "**/tests/**/*.test.js",
        "!**/tests/_template.test.js"
    ],
    
    // 测试环境
    testEnvironment: "node",
    
    // 覆盖率报告配置
    collectCoverageFrom: [
        "algorithms/**/*.js",
        "!algorithms/**/index.js"
    ],
    
    // 覆盖率阈值
    coverageThreshold: {
        global: {
            branches: 70,
            functions: 70,
            lines: 70,
            statements: 70
        }
    },
    
    // 详细输出
    verbose: true
};
