import Node from "./node";

export default class LinkedList {
  constructor() {
    this.head = null;
  }

  append(value) {
    if (this.head === null) {
      this.prepend(value);
    } else {
      let tmp = this.head;

      while (tmp.nextNode !== null) {
        tmp = tmp.nextNode;
      }
      let tmpNode = new Node();
      tmpNode.value = value;
      tmpNode.nextNode = null;
      tmp.nextNode = tmpNode;
    }
  }

  prepend(value) {
    let tmpNode = new Node();
    tmpNode.value = value;
    tmpNode.nextNode = this.head;
    this.head = tmpNode;
  }

  size() {
    let res = 0;
    if (this.head === null) {
      return res;
    } else {
      let tmp = this.head;
      while (tmp.nextNode !== null) {
        res += 1;
        tmp = tmp.nextNode;
      }
      return ++res;
    }
  }

  //   head() {
  //     return this.head;
  //   }

  tail() {
    let tmp = this.head;
    while (tmp.nextNode !== null) {
      tmp = tmp.nextNode;
    }
    return tmp;
  }

  at(index) {
    let count = 0;
    let tmp = this.head;
    while (count !== index) {
      tmp = tmp.nextNode;
      count++;
    }
    return tmp;
  }

  pop() {
    let tmp = this.head;
    while (tmp !== null && tmp.nextNode !== null) {
      if (tmp.nextNode.nextNode === null) {
        tmp.nextNode = null;
      }
      tmp = tmp.nextNode;
    }
  }

  contains(value) {
    let tmp = this.head;
    while (tmp !== null) {
      if (tmp.value === value) {
        return true;
      }
      tmp = tmp.nextNode;
    }
    return false;
  }

  find(value) {
    let tmp = this.head;
    let res = 0;
    while (tmp !== null) {
      if (tmp.value === value) {
        return res;
      }
      tmp = tmp.nextNode;
      res++;
    }

    return null;
  }

  toString() {
    let tmp = this.head;
    let res = "";
    while (tmp !== null) {
      res = res.concat("( " + tmp.value + " ) -> ");
      tmp = tmp.nextNode;
    }
    res = res.concat("null");

    return res;
  }

  insertAt(value, index) {
    let next = new Node();
    next.value = value;

    let cur = this.head;
    let prev = null;
    let res = 0;

    if (index === 0) {
      next.nextNode = this.head;
      this.head = next;
      return;
    }

    while (cur !== null && res < index) {
      prev = cur;
      cur = cur.nextNode;
      res++;
    }

    if (res === index) {
      next.nextNode = cur;
      prev.nextNode = next;
      return;
    }

    return "Out of bound";
  }

  removeAt(index) {
    if (this.head === null) {
      return "Out Of Bound";
    }

    if (index === 0) {
      this.head = this.head.nextNode;
      return;
    }

    let cur = this.head;
    let prev = null;
    let res = 0;

    while (cur !== null && res < index) {
      prev = cur;
      cur = cur.nextNode;
      res++;
    }

    if (res === index && cur) {
      prev.nextNode = cur.nextNode;
      return;
    }

    return "Out Of Bound";
  }
}
