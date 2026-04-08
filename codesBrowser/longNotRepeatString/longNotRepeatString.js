/**
 * 找出字符串中不含有重复字符的最长子串的长度
 * @param {string} s - 输入字符串
 * @return {number} 最长子串的长度
 */
function lengthOfLongestSubstring(s) {
    if (!s) return 0;
    
    let maxLength = 0;
    let start = 0;
    const charIndexMap = new Map();
    
    for (let end = 0; end < s.length; end++) {
        const currentChar = s[end];
        
        // 如果字符已存在且在当前窗口内，则移动起始位置
        if (charIndexMap.has(currentChar) && charIndexMap.get(currentChar) >= start) {
            start = charIndexMap.get(currentChar) + 1;
        }
        
        // 更新字符的最新位置
        charIndexMap.set(currentChar, end);
        
        // 更新最大长度
        maxLength = Math.max(maxLength, end - start + 1);
    }
    
    return maxLength;
}

// 导出函数供其他模块使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = lengthOfLongestSubstring;
}