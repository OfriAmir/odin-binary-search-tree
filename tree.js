import nodeIns from "./node.js"

export default function tree(arr) {
    const fixedArr = (function(){
        const fixedArr = arr
        .reduce((resultArr, num) => {
            if (!resultArr.includes(num)){
                resultArr.push(num)
            }
            return resultArr
        },[])
        .sort((a,b) => a - b)

        return fixedArr  
    })()

    const buildTree = function(arr, start = 0, end = arr.length - 1){
        if (start > end) return null
        const mid = Math.floor((end + start) / 2)
        const root = nodeIns(arr[mid])

        root.left = buildTree(arr, start, mid - 1)
        root.right = buildTree(arr, mid + 1, end)

        return root
    }

    let root = buildTree(fixedArr)

    const prettyPrint = (node = root, prefix = '', isLeft = true) => {
        if (node === null || node === undefined) {
            return;
        }

        prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
        console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.value}`);
        prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
    }

    const includes = (value, node = root) => {
        if (node === null){
            return false
        }
        if (node.value === value){
            return true
        }
        if (includes(value, node.left)){
            return true
        }
        if (includes(value, node.right)){
            return true
        }
        return false
    }

    const insert = (value) => {
        let node = root
        if (node === null){
            root = nodeIns(value)
        } else {
            //Iterative solution with space complexity of O(1), as opposed to the recursive solution with space complexity O(h) (h is the height of the tree, the longest path to a leaf node that the tree has).  
            while (true) {
                if (node.value === value){
                    return
                } else if (value < node.value){
                    if (node.left !== null){
                        node = node.left
                    } else {
                        node.left = nodeIns(value)
                        return 
                    }
                } else if (value > node.value){
                    if (node.right !== null){
                        node = node.right
                    } else {
                        node.right = nodeIns(value)
                        return
                    }
                }
            }
        }
    }

    const deleteItem = (value) => {
        //An iterative, long, unreadable solution I came up with. interchangeably, you could use a recursive solution that will return the tree without the specified node (instead of returning nothing), so that you can say that deleting the value from the tree is like deleting the value from a subtree... There's more to it, read the solution here: https://www.geeksforgeeks.org/dsa/deletion-in-binary-search-tree/.
        let node = root
        while (true){
            if (node === null) {
                return
            } else if (value < node.value){
                if (node.left.value === value) {
                    if (node.left.left === null && node.left.right === null){
                        node.left = null
                        return
                    }
                }
                node = node.left
            } else if  (value > node.value){
                if (node.right.value === value) {
                    if (node.right.left === null && node.right.right === null){
                        node.right = null
                        return
                    }
                }
                node = node.right
            } else if (node.value === value){
                if (node.left === null){
                    node.value = node.right.value
                    node.right = node.right.right
                    node.left = node.right.left
                    return
                } else if (node.right === null){
                    node.value = node.left.value
                    node.right = node.left.right
                    node.left = node.left.left
                    return
                } else {
                    //take the lowest of the right tree or the highest of the right tree and replace in with the root (node)
                    let tmpNode = node.right
                    if (tmpNode.left === null){
                        node.value = node.right.value
                        node.right = node.right.right
                        return
                    } else {
                        while (true){
                            if (tmpNode.left.left === null){
                                node.value = tmpNode.left.value
                                tmpNode.left = tmpNode.left.right
                                return
                            } else {
                                tmpNode = tmpNode.left
                            }
                        }
                    }
                }
            }
        }
    }

    // recursively. there is an iterative solution that I will maybe try to implement later.
    // Also, makes use of a linked list
    const levelOrderForEach = (callback, queueHead = {...root}, queueTail = queueHead) => {
        if (!(callback instanceof Function)) throw TypeError("First argument is not a function")
        let newQueueTail
        if (queueHead === null || queueHead === undefined) return
        callback(queueHead.value)
        if (queueHead.left === null && queueHead.right === null){
            newQueueTail = queueTail
        }
        if (queueHead.left !== null) {
            queueTail.next = queueHead.left
            newQueueTail = queueTail.next
        }
        if (queueHead.right !== null) {
            if (queueTail.next !== null && queueTail.next !== undefined){
                queueTail.next.next = queueHead.right
                newQueueTail = queueTail.next.next
            } else {
                queueTail.next = queueHead.right
                newQueueTail = queueTail.next
            }
        }

        const newQueueHead = queueHead.next
        if (newQueueHead === undefined) return 
        levelOrderForEach(callback, newQueueHead, newQueueTail)

    }

    const inOrderForEach = (callback, node = root) => {
        if (!(callback instanceof Function)) throw TypeError("First argument is not a function")
        if (node === null) return
        inOrderForEach(callback, node.left)
        callback(node.value)
        inOrderForEach(callback, node.right)
    }

    const preOrderForEach = (callback, node = root) => {
        if (!(callback instanceof Function)) throw TypeError("First argument is not a function")
        if (node === null) return
        callback(node.value)
        preOrderForEach(callback, node.left)
        preOrderForEach(callback, node.right)
    }

    const postOrderForEach = (callback, node = root) => {
        if (!(callback instanceof Function)) throw TypeError("First argument is not a function")
        if (node === null) return
        postOrderForEach(callback, node.left)
        postOrderForEach(callback, node.right)
        callback(node.value)
    }

    const height = (value, node = root) => {
        if (node === null) return
        if (node.value === value) {
            let leftHeight = 0
            let rightHeight = 0
            if (node.left === null && node.right === null) {
                return 0
            }
            if (node.right !== null){
                rightHeight = height(node.right.value, node.right)
            }
            if (node.left !== null){
                leftHeight = height(node.left.value, node.left)
            }
            [leftHeight, rightHeight].forEach(item => {
                if (item === undefined) item = 0
            })
            return Math.max(leftHeight, rightHeight) + 1
        }
        if (value < node.value){
            return height(value, node.left)
        } else if (value > node.value){
            return height(value, node.right)
        }
    }

    const depth = (value, node = root, result = 1) => {
        if (node === null || node === undefined) return
        if (node.value === value) return result
        else {
            result++
            if (value < node.value){
                return depth(value, node.left, result)
            } else if (value > node.value){
                return depth(value, node.right, result)
            }
        }        
    }

    const isBalanced = (node = root) => {
        if (node === undefined) return
        if (node === null) return true
        let leftHeight = 0
        let rightHeight = 0
        let leftIsBalanced = true
        let rightIsBalanced = true
        if (node.left !== null){
            leftHeight = height(node.left.value, node.left)
            leftIsBalanced = isBalanced(node.left)
        }
        if (node.right !== null){
            rightHeight = height(node.right.value, node.right)
            rightIsBalanced = isBalanced(node.right)
        }
        const hasRequiredHeightDifference = [-1,0,1].includes(leftHeight - rightHeight)
        const hasBalancedSubtrees = (leftIsBalanced && rightIsBalanced) ? true : false
        if (hasRequiredHeightDifference && hasBalancedSubtrees) return true
        else return false
    }

    const rebalance = (node = root) => {
        const valuesArr = []
        //in order traversal of a binary search tree gives the sorted values, so I don't need to sort the array.
        inOrderForEach(val => valuesArr.push(val), node)
        root = buildTree(valuesArr)
        return root
    }

    return {prettyPrint, includes, insert, deleteItem, levelOrderForEach, inOrderForEach, preOrderForEach, postOrderForEach, height, depth, isBalanced, rebalance}
}

const driverFunc = (() => {
    const randomArr = []
    for (let i = 0; i < 20; i++){
        randomArr.push(Math.floor(Math.random()*100))
    }
    const myTree = tree(randomArr)
    console.log(myTree.isBalanced())
    myTree.levelOrderForEach(n => console.log(n))
    myTree.inOrderForEach(n => console.log(n))
    myTree.preOrderForEach(n => console.log(n))
    myTree.postOrderForEach(n => console.log(n))
    myTree.insert(101)
    myTree.insert(1001)
    myTree.insert(7124)
    myTree.insert(192)
    myTree.insert(14141)
    myTree.insert(347)
    myTree.insert(212)
    console.log(myTree.isBalanced())
    myTree.rebalance()
    console.log(myTree.isBalanced())
    myTree.levelOrderForEach(n => console.log(n))
    myTree.inOrderForEach(n => console.log(n))
    myTree.preOrderForEach(n => console.log(n))
    myTree.postOrderForEach(n => console.log(n))
})()

