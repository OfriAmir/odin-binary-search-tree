import nodeIns from "./node.js"

export default function Tree(arr) {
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

    const root = buildTree(fixedArr)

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

    const delete = (value) => {
        let node = root
        while (true){
            if (node.value === value){
                if (node.left === null && node.right === null){
                    node.value = value
                    return
                } else if (node.left === null){
                    node.value = node.right.value
                    node.right = null
                    return
                } else if (node.right === null){
                    node.value = node.left.value
                    node.left = null
                    return
                } else {
                    //take the lowest of the right tree or the highest of the right tree and replace in with the root (node)
                }
            }
        }
    }
    return {root, prettyPrint, includes, insert, delete}
}

const myTree = new Tree([1,65,32,7,8,7,1,9,3,65])
myTree.insert(4)
myTree.insert(5)
myTree.prettyPrint()
