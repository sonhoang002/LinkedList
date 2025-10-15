/*
 * ATTENTION: The "eval" devtool has been used (maybe by default in mode: "development").
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
/******/ (() => { // webpackBootstrap
/******/ 	"use strict";
/******/ 	var __webpack_modules__ = ({

/***/ "./src/index.js":
/*!**********************!*\
  !*** ./src/index.js ***!
  \**********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony import */ var _linkedList__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./linkedList */ \"./src/linkedList.js\");\n\n\nconst list = new _linkedList__WEBPACK_IMPORTED_MODULE_0__[\"default\"]();\nlist.append(\"dog\");\nlist.append(\"cat\");\nlist.append(\"parrot\");\nlist.append(\"hamster\");\nlist.append(\"snake\");\nlist.append(\"turtle\");\n\n\n//# sourceURL=webpack://linkedlist/./src/index.js?\n}");

/***/ }),

/***/ "./src/linkedList.js":
/*!***************************!*\
  !*** ./src/linkedList.js ***!
  \***************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

eval("{__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ LinkedList)\n/* harmony export */ });\nclass LinkedList {\n  constructor() {\n    this.head = null;\n  }\n\n  append(value) {\n    if (this.head === null) {\n      this.prepend(value);\n    } else {\n      let tmp = this.head;\n\n      while (tmp.nextNode !== null) {\n        tmp = tmp.nextNode;\n      }\n      let tmpNode = new Node();\n      tmpNode.value = value;\n      tmpNode.nextNode = null;\n      tmp.nextNode = tmpNode;\n    }\n  }\n\n  prepend(value) {\n    let tmpNode = new Node();\n    tmpNode.value = value;\n    tmpNode.nextNode = this.head;\n    this.head = tmpNode;\n  }\n\n  size() {\n    let res = 0;\n    if (this.head === null) {\n      return res;\n    } else {\n      let tmp = this.head;\n      while (tmp.nextNode !== null) {\n        res += 1;\n        tmp = tmp.nextNode;\n      }\n      return ++res;\n    }\n  }\n\n  //   head() {\n  //     return this.head;\n  //   }\n\n  tail() {\n    let tmp = this.head;\n    while (tmp.nextNode !== null) {\n      tmp = tmp.nextNode;\n    }\n    return tmp;\n  }\n\n  at(index) {\n    let count = 0;\n    let tmp = this.head;\n    while (count !== index) {\n      tmp = tmp.nextNode;\n      count++;\n    }\n    return tmp;\n  }\n\n  pop() {\n    let tmp = this.head;\n    while (tmp !== null && tmp.nextNode !== null) {\n      if (tmp.nextNode.nextNode === null) {\n        tmp.nextNode = null;\n      }\n      tmp = tmp.nextNode;\n    }\n  }\n\n  contains(value) {\n    let tmp = this.head;\n    while (tmp !== null) {\n      if (tmp.value === value) {\n        return true;\n      }\n      tmp = tmp.nextNode;\n    }\n    return false;\n  }\n\n  find(value) {\n    let tmp = this.head;\n    let res = 0;\n    while (tmp !== null) {\n      if (tmp.value === value) {\n        return res;\n      }\n      tmp = tmp.nextNode;\n      res++;\n    }\n\n    return null;\n  }\n\n  toString() {\n    let tmp = this.head;\n    let res = \"\";\n    while (tmp !== null) {\n      res = res.concat(\"( \" + tmp.value + \" ) -> \");\n      tmp = tmp.nextNode;\n    }\n    res = res.concat(\"null\");\n\n    return res;\n  }\n\n  insertAt(value, index) {\n    let next = new Node();\n    next.value = value;\n\n    let cur = this.head;\n    let prev = null;\n    let res = 0;\n\n    if (index === 0) {\n      next.nextNode = this.head;\n      this.head = next;\n      return;\n    }\n\n    while (cur !== null && res < index) {\n      prev = cur;\n      cur = cur.nextNode;\n      res++;\n    }\n\n    if (res === index) {\n      next.nextNode = cur;\n      prev.nextNode = next;\n      return;\n    }\n\n    return \"Out of bound\";\n  }\n\n  removeAt(index) {\n    if (this.head === null) {\n      return \"Out Of Bound\";\n    }\n\n    if (index === 0) {\n      this.head = this.head.nextNode;\n      return;\n    }\n\n    let cur = this.head;\n    let prev = null;\n    let res = 0;\n\n    while (cur !== null && res < index) {\n      prev = cur;\n      cur = cur.nextNode;\n      res++;\n    }\n\n    if (res === index && cur) {\n      prev.nextNode = cur.nextNode;\n      return;\n    }\n\n    return \"Out Of Bound\";\n  }\n}\n\nclass Node {\n  constructor() {\n    this.value = null;\n    this.nextNode = null;\n  }\n}\n\n\n//# sourceURL=webpack://linkedlist/./src/linkedList.js?\n}");

/***/ })

/******/ 	});
/************************************************************************/
/******/ 	// The module cache
/******/ 	var __webpack_module_cache__ = {};
/******/ 	
/******/ 	// The require function
/******/ 	function __webpack_require__(moduleId) {
/******/ 		// Check if module is in cache
/******/ 		var cachedModule = __webpack_module_cache__[moduleId];
/******/ 		if (cachedModule !== undefined) {
/******/ 			return cachedModule.exports;
/******/ 		}
/******/ 		// Create a new module (and put it into the cache)
/******/ 		var module = __webpack_module_cache__[moduleId] = {
/******/ 			// no module.id needed
/******/ 			// no module.loaded needed
/******/ 			exports: {}
/******/ 		};
/******/ 	
/******/ 		// Execute the module function
/******/ 		__webpack_modules__[moduleId](module, module.exports, __webpack_require__);
/******/ 	
/******/ 		// Return the exports of the module
/******/ 		return module.exports;
/******/ 	}
/******/ 	
/************************************************************************/
/******/ 	/* webpack/runtime/define property getters */
/******/ 	(() => {
/******/ 		// define getter functions for harmony exports
/******/ 		__webpack_require__.d = (exports, definition) => {
/******/ 			for(var key in definition) {
/******/ 				if(__webpack_require__.o(definition, key) && !__webpack_require__.o(exports, key)) {
/******/ 					Object.defineProperty(exports, key, { enumerable: true, get: definition[key] });
/******/ 				}
/******/ 			}
/******/ 		};
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/hasOwnProperty shorthand */
/******/ 	(() => {
/******/ 		__webpack_require__.o = (obj, prop) => (Object.prototype.hasOwnProperty.call(obj, prop))
/******/ 	})();
/******/ 	
/******/ 	/* webpack/runtime/make namespace object */
/******/ 	(() => {
/******/ 		// define __esModule on exports
/******/ 		__webpack_require__.r = (exports) => {
/******/ 			if(typeof Symbol !== 'undefined' && Symbol.toStringTag) {
/******/ 				Object.defineProperty(exports, Symbol.toStringTag, { value: 'Module' });
/******/ 			}
/******/ 			Object.defineProperty(exports, '__esModule', { value: true });
/******/ 		};
/******/ 	})();
/******/ 	
/************************************************************************/
/******/ 	
/******/ 	// startup
/******/ 	// Load entry module and return exports
/******/ 	// This entry module can't be inlined because the eval devtool is used.
/******/ 	var __webpack_exports__ = __webpack_require__("./src/index.js");
/******/ 	
/******/ })()
;