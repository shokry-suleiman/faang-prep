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
    let sum = 0;

    function getPath(node, sum) {
        if (!node)
            return 

        sum += node.val;


        path.push(node.val);

        console.log(path, targetSum, sum)
      
        if (!node.left && !node.right && sum == targetSum) {
            result.push([...path]);
        }
        getPath(node.left, sum)
        getPath(node.right, sum)
        path.pop()

    }

    getPath(root, 0)
    return result
};