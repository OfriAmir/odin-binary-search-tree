import Node from "./node.js"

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
        const root = new Node(arr[mid])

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

    return {root, prettyPrint, includes}
}

const myTree = new Tree([1,65,32,7,8,7,1,9,3,65])
console.log(myTree.prettyPrint())

