export const a = 1 //named export because we are exporting and importing it by name
export const b = 2
export const c = 3
export const d = 4

// This is default export. Both syntax will work 
// let obj;
// export default obj = {
//     a:1,
//     b:"Ayuish"
// }

const obj ={
    x:5,
    y:10
}
export default obj;

// This is for commonjs 
modules.export={
    a:1,
    b:2
}