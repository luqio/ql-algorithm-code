/**
 * Reverse String
 * LeetCode #344 - Reverse String
 * 
 * @param {string} s - 输入字符串
 * @return {string} 反转后的字符串
 * 
 * @example
 * reverseString("hello") // returns "olleh"
 * reverseString("world") // returns "dlrow"
 * 
 * 时间复杂度: O(n)
 * 空间复杂度: O(n)
 */
function reverseString(s) {
    return s.split('').reverse().join('');
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = reverseString;
}
