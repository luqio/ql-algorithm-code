const reverseString = require('../../algorithms/string/reverseString');

describe('Reverse String - LeetCode #[题号]', () => {
    // 基础测试用例
    test('应该反转 "hello" 为 "olleh"', () => {
        expect(reverseString('hello')).toBe('olleh');
    });

    test('应该反转 "world" 为 "dlrow"', () => {
        expect(reverseString('world')).toBe('dlrow');
    });

    // 边界情况测试
    test('应该处理空字符串', () => {
        expect(reverseString('')).toBe('');
    });

    test('应该处理单字符', () => {
        expect(reverseString('a')).toBe('a');
    });

    // 更多测试用例...
    test('应该处理包含空格的字符串', () => {
        expect(reverseString('hello world')).toBe('dlrow olleh');
    });

    test('应该处理特殊字符', () => {
        expect(reverseString('a1b2!')).toBe('!2b1a');
    });
});
