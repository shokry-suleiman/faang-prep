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
 * @return {number[][]}
 */
var pathSum = function (root, targetSum) {
    let result = [];
    let path = [];

    function dfs(node, sum) {
        if (!node)
            return null;

        path.push(node.val);
        sum += node.val

        if (!node.left && !node.right && sum == targetSum) {
            result.push([...path]);
            // sum = 0;
        }

        dfs(node.left, sum)
        dfs(node.right, sum)
        path.pop()
    }

    dfs(root, 0);

    return result
};