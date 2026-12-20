/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
/**
 * @param {TreeNode} root
 * @param {number} targetSum
 * @return {boolean}
 */
var hasPathSum = function (root, targetSum) {
    return dfs(root, 0, targetSum)
};

var dfs = function (node, sum, targetSum) {
    if (!node)
        return false

    sum += node.val;
    if (!node.left && !node.right && sum == targetSum)
        return true

    return dfs(node.left, sum, targetSum) || dfs(node.right, sum, targetSum)

}