const lengthOfLongestSubstring = require('../../algorithms/string/longestSubstringWithoutRepeating');

describe('Longest Substring Without Repeating Characters', () => {
    // 基础测试用例
    test('should return 3 for "abcabcbb"', () => {
        expect(lengthOfLongestSubstring('abcabcbb')).toBe(3);
    });

    test('should return 1 for "bbbbb"', () => {
        expect(lengthOfLongestSubstring('bbbbb')).toBe(1);
    });

    test('should return 3 for "pwwkew"', () => {
        expect(lengthOfLongestSubstring('pwwkew')).toBe(3);
    });

    // 边界情况测试
    test('should return 0 for empty string', () => {
        expect(lengthOfLongestSubstring('')).toBe(0);
    });

    test('should return 1 for single character', () => {
        expect(lengthOfLongestSubstring('a')).toBe(1);
    });

    test('should handle string with all unique characters', () => {
        expect(lengthOfLongestSubstring('abcdef')).toBe(6);
    });

    test('should handle string with spaces', () => {
        expect(lengthOfLongestSubstring('abc abc')).toBe(4); // "abc "
    });

    // 特殊字符测试
    test('should handle special characters', () => {
        expect(lengthOfLongestSubstring('!@#$%^&*()')).toBe(10);
    });

    test('should handle mixed case letters', () => {
        expect(lengthOfLongestSubstring('aA')).toBe(2); // 'a' and 'A' are different
    });

    // 复杂场景测试
    test('should handle long repeating pattern', () => {
        expect(lengthOfLongestSubstring('abcdeabcde')).toBe(5);
    });

    test('should handle dvdf case', () => {
        expect(lengthOfLongestSubstring('dvdf')).toBe(3); // "vdf"
    });

    test('should handle anviaj case', () => {
        expect(lengthOfLongestSubstring('anviaj')).toBe(5); // "nviaj"
    });
});
