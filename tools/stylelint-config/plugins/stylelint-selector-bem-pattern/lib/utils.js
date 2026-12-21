export function isRegExp(object) {
  return Object.prototype.toString.call(object) === '[object RegExp]';
}
export function isObject(object) {
  return Object.prototype.toString.call(object) === '[object Object]';
}
