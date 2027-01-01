var DEKEKU_BUNDLE = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all) __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if ((from && typeof from === "object") || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, {
            get: () => from[key],
            enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable,
          });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // src/dekeku.js
  var dekeku_exports = {};
  __export(dekeku_exports, {
    default: () => dekeku_default,
    dekekuFunction: () => dekekuFunction,
  });

  // src/core/loader.js
  function hideLoader() {
    const loader = document.getElementById("loadingScreen");
    if (loader) {
      loader.style.opacity = "0";
      setTimeout(() => {
        loader.innerHTML = "";
        loader.className = "";
        loader.style = "";
      }, 500);
    }
  }
  (function addLoaderIfNotExists() {
    if (!document.getElementById("loadingScreen")) {
      const loader = document.createElement("div");
      loader.id = "loadingScreen";
      loader.className = "loader";
      document.body.appendChild(loader);
    }
  })();

  // src/utils/utils.js
  function showAlert2(message, type = "info", duration = 3e3) {
    const existing = document.getElementById("wrapperAlert");
    if (existing) existing.remove();
    const typeMap = {
      error: "danger",
      success: "success",
      info: "info",
      warning: "warning",
    };
    type = typeMap[type] || type;
    const wrapper = document.createElement("div");
    wrapper.id = "wrapperAlert";
    wrapper.className = "position-fixed start-50 translate-middle-x mt-3";
    wrapper.style.zIndex = "1055";
    wrapper.style.width = "80vw";
    wrapper.style.top = "20px";
    wrapper.style.left = "50%";
    wrapper.style.transform = "translateX(-50%)";
    const alert2 = document.createElement("div");
    alert2.className = `alert alert-${type} shadow-soft`;
    alert2.role = "alert";
    const messageSpan = document.createElement("span");
    messageSpan.className = "alert-inner--text";
    messageSpan.textContent = message;
    const closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "close";
    closeBtn.setAttribute("data-dismiss", "alert");
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.innerHTML = `<span aria-hidden="true">&times;</span>`;
    alert2.appendChild(closeBtn);
    alert2.appendChild(messageSpan);
    wrapper.appendChild(alert2);
    document.body.appendChild(wrapper);
    if (duration > 0) {
      setTimeout(() => {
        alert2.style.opacity = "0";
        setTimeout(() => wrapper.remove(), 300);
      }, duration);
    }
  }
  window.alert = function (message) {
    showAlert2(message, "error");
  };
  function waitForCondition(conditionFn, callback, options = {}) {
    const {
      interval = 50,
      timeout = 1e4,
      onTimeout = () => console.warn("\u23F0 waitForCondition timeout tercapai"),
    } = options;
    const start = Date.now();
    const check = () => {
      try {
        if (conditionFn()) {
          callback();
        } else if (Date.now() - start >= timeout) {
          onTimeout();
        } else {
          setTimeout(check, interval);
        }
      } catch (err) {
        console.error("\u274C waitForCondition error:", err);
        onTimeout();
      }
    };
    check();
  }
  function getJsonFromSession(key) {
    try {
      const storedData = sessionStorage.getItem(key);
      if (!storedData) return null;
      return JSON.parse(storedData);
    } catch (error) {
      console.error(`Gagal parse data untuk key "${key}":`, error);
      return null;
    }
  }
  function saveJsonToSession(key, value) {
    try {
      sessionStorage.setItem(key, JSON.stringify(value));
    } catch (error) {
      console.error(`Gagal simpan data untuk key "${key}":`, error);
    }
  }
  function getDekeku() {
    return getJsonFromSession("_dekeku");
  }
  function saveDekeku() {
    const state = window._dekeku;
    if (!state) return false;
    state.prosesJs = 0;
    return saveJsonToSession("_dekeku", state);
  }
  function pushUniqueObj(arr, key, ...items) {
    for (const item of items) {
      if (!arr.some((existing) => existing[key] === item[key])) {
        arr.push(item);
      }
    }
  }
  function makeFlagProxy(callback, ...params2) {
    return new Proxy(
      { value: false },
      {
        set(target, prop, val) {
          if (prop === "value" && val === true) {
            callback(...params2);
            target[prop] = false;
            return true;
          }
          target[prop] = val;
          return true;
        },
        get(target, prop) {
          return target[prop];
        },
      }
    );
  }
  function waitUntilTrue(conditionFn, interval = 100, timeout = 5e3) {
    return new Promise((resolve, reject) => {
      if (typeof conditionFn !== "function") {
        return reject(new Error("Parameter harus berupa function yang mengembalikan boolean"));
      }
      const timer = setInterval(() => {
        try {
          if (conditionFn()) {
            clearInterval(timer);
            clearTimeout(timeoutTimer);
            resolve(true);
          }
        } catch (e) {
          console.error("Error saat mengecek kondisi:", e);
        }
      }, interval);
      const timeoutTimer = setTimeout(() => {
        clearInterval(timer);
        reject(new Error("Timeout: kondisi tidak pernah terpenuhi"));
      }, timeout);
    });
  }
  async function updateDataAtt(attrName, dataObj) {
    const elements = document.querySelectorAll(`[data-${attrName}]`);
    elements.forEach((el) => {
      let currentData = {};
      try {
        currentData = JSON.parse(el.getAttribute(`data-${attrName}`) || "{}");
      } catch (e) {
        console.warn(`Gagal parsing data-${attrName}:`, e);
      }
      for (const key in currentData) {
        const attr = currentData[key];
        if (dataObj.hasOwnProperty(key)) {
          const value = dataObj[key];
          if (attr in el) {
            el[attr] = value;
          } else {
            el.setAttribute(attr, value);
          }
        }
      }
      el.removeAttribute(`data-${attrName}`);
    });
  }
  function flattenWithPrefix(data, prefix) {
    let newData = { ...data };
    if (data[prefix]) {
      Object.entries(data[prefix]).forEach(([key, value]) => {
        newData[`${prefix}_${key}`] = value;
      });
    }
    return newData;
  }
  function insertCommentAtTop(commentText) {
    const existing = Array.from(document.childNodes).some(
      (node) => node.nodeType === 8 && node.nodeValue.trim() === commentText.trim()
    );
    if (existing) return;
    const commentNode = document.createComment(commentText);
    document.insertBefore(commentNode, document.documentElement);
  }
  function urwah() {
    const commentText = `
================================
Semoga Allah memberikan keberkahan pada usaha dagang ini, melapangkan rezeki, dan menjadikannya jalan kebaikan. Sebagaimana Allah memberkahi perdagangan sahabat-Nya, Urwah Al-Bariqi ra., semoga setiap transaksi yang dilakukan mendatangkan manfaat, keberkahan, dan ridha Allah Ta\u2019ala.

Dibuat oleh: Wahyu Ajis Mustofa
Brand: Dekeku
================================
  `;
    return insertCommentAtTop(commentText);
  }

  // src/core/initConfig.js
  async function initConfig() {
    try {
      const res = await fetch(`${location.origin}/config.json?t=${Date.now()}`);
      if (!res.ok) {
        console.error("Repository belum dikonfigurasi. Status:", res.status);
        showAlert2("Repository belum dikonfigurasi. Silakan hubungi Admin.", "error");
        return null;
      }
      const raw = await res.text();
      const data = JSON.parse(raw);
      if (!data.repository) {
        console.warn("Properti 'repository' tidak ditemukan dalam config.json");
        showAlert2("Konfigurasi tidak lengkap. Hubungi Admin.", "error");
        return null;
      }
      return data.repository;
    } catch (err) {
      console.error("Gagal mengambil konfigurasi:", err);
      showAlert2("Terjadi kesalahan saat memuat konfigurasi.", "error");
      return null;
    }
  }

  // src/core/gtag.js
  function gtag() {
    const isValidID = /^[A-Z0-9\-]+$/.test(_dekeku.repo.googleAnalitik);
    if (!isValidID) {
      console.warn("ID GTag tidak valid:", _dekeku.repo.googleAnalitik);
      return;
    }
    if (window._gtagInitialized) return;
    window._gtagInitialized = true;
    const gtagScript = document.createElement("script");
    gtagScript.async = true;
    gtagScript.src = `https://www.googletagmanager.com/gtag/js?id=${_dekeku.repo.googleAnalitik}`;
    const inlineScript = document.createElement("script");
    inlineScript.textContent = `
    window.dataLayer = window.dataLayer || [];
    function gtag(){dataLayer.push(arguments);}
    gtag('js', new Date());
    gtag('config', '${_dekeku.repo.googleAnalitik}');
  `;
    const head = document.head || document.getElementsByTagName("head")[0];
    head.appendChild(gtagScript);
    head.appendChild(inlineScript);
  }

  // src/utils/jsonHandler.js
  function isNonEmptyObject(obj) {
    return (
      typeof obj === "object" && obj !== null && !Array.isArray(obj) && Object.keys(obj).length > 0
    );
  }

  // node_modules/sift/es5m/index.js
  var extendStatics = function (d, b) {
    extendStatics =
      Object.setPrototypeOf ||
      ({ __proto__: [] } instanceof Array &&
        function (d2, b2) {
          d2.__proto__ = b2;
        }) ||
      function (d2, b2) {
        for (var p in b2) if (Object.prototype.hasOwnProperty.call(b2, p)) d2[p] = b2[p];
      };
    return extendStatics(d, b);
  };
  function __extends(d, b) {
    if (typeof b !== "function" && b !== null)
      throw new TypeError("Class extends value " + String(b) + " is not a constructor or null");
    extendStatics(d, b);
    function __() {
      this.constructor = d;
    }
    d.prototype = b === null ? Object.create(b) : ((__.prototype = b.prototype), new __());
  }
  var typeChecker = function (type) {
    var typeString = "[object " + type + "]";
    return function (value) {
      return getClassName(value) === typeString;
    };
  };
  var getClassName = function (value) {
    return Object.prototype.toString.call(value);
  };
  var comparable = function (value) {
    if (value instanceof Date) {
      return value.getTime();
    } else if (isArray(value)) {
      return value.map(comparable);
    } else if (value && typeof value.toJSON === "function") {
      return value.toJSON();
    }
    return value;
  };
  var coercePotentiallyNull = function (value) {
    return value == null ? null : value;
  };
  var isArray = typeChecker("Array");
  var isObject = typeChecker("Object");
  var isFunction = typeChecker("Function");
  var isProperty = function (item, key) {
    return item.hasOwnProperty(key) && !isFunction(item[key]);
  };
  var isMissingArrayProperty = function (key, owner) {
    return Array.isArray(owner) && !(key in owner) && isNaN(Number(key));
  };
  var getIgnoringObjectPrototype = function (obj, key) {
    var value = obj[key];
    var inherited = Object.prototype[key];
    return inherited === void 0 ||
      value !== inherited ||
      Object.prototype.hasOwnProperty.call(obj, key)
      ? value
      : void 0;
  };
  var isVanillaObject = function (value) {
    return (
      value &&
      (value.constructor === Object ||
        value.constructor === Array ||
        value.constructor.toString() === "function Object() { [native code] }" ||
        value.constructor.toString() === "function Array() { [native code] }") &&
      !getIgnoringObjectPrototype(value, "toJSON")
    );
  };
  var equals = function (a, b) {
    if (a == null && a == b) {
      return true;
    }
    if (a === b) {
      return true;
    }
    if (Object.prototype.toString.call(a) !== Object.prototype.toString.call(b)) {
      return false;
    }
    if (isArray(a)) {
      if (a.length !== b.length) {
        return false;
      }
      for (var i = 0, length_1 = a.length; i < length_1; i++) {
        if (!equals(a[i], b[i])) return false;
      }
      return true;
    } else if (isObject(a)) {
      if (Object.keys(a).length !== Object.keys(b).length) {
        return false;
      }
      for (var key in a) {
        if (!Object.prototype.hasOwnProperty.call(a, key)) continue;
        if (!equals(a[key], b[key])) return false;
      }
      return true;
    }
    return false;
  };
  var walkKeyPathValues = function (item, keyPath, next, depth, key, owner, leaf) {
    if (leaf === void 0) {
      leaf = true;
    }
    var currentKey = keyPath[depth];
    if (isArray(item) && isNaN(Number(currentKey)) && !isProperty(item, currentKey)) {
      for (var i = 0, length_1 = item.length; i < length_1; i++) {
        if (!walkKeyPathValues(item[i], keyPath, next, depth, i, item, leaf)) {
          return false;
        }
      }
    }
    if (depth === keyPath.length || item == null) {
      return next(item, key, owner, depth === 0, depth === keyPath.length && (depth > 0 || leaf));
    }
    return walkKeyPathValues(item[currentKey], keyPath, next, depth + 1, currentKey, item);
  };
  var BaseOperation =
    /** @class */
    (function () {
      function BaseOperation2(params2, owneryQuery, options, name) {
        this.params = params2;
        this.owneryQuery = owneryQuery;
        this.options = options;
        this.name = name;
        this.init();
      }
      BaseOperation2.prototype.init = function () {};
      BaseOperation2.prototype.reset = function () {
        this.done = false;
        this.keep = false;
      };
      return BaseOperation2;
    })();
  var GroupOperation =
    /** @class */
    (function (_super) {
      __extends(GroupOperation2, _super);
      function GroupOperation2(params2, owneryQuery, options, children) {
        var _this = _super.call(this, params2, owneryQuery, options) || this;
        _this.children = children;
        return _this;
      }
      GroupOperation2.prototype.reset = function () {
        this.keep = false;
        this.done = false;
        for (var i = 0, length_2 = this.children.length; i < length_2; i++) {
          this.children[i].reset();
        }
      };
      GroupOperation2.prototype.childrenNext = function (item, key, owner, root, leaf) {
        var done = true;
        var keep = true;
        for (var i = 0, length_3 = this.children.length; i < length_3; i++) {
          var childOperation = this.children[i];
          if (!childOperation.done) {
            childOperation.next(item, key, owner, root, leaf);
          }
          if (!childOperation.keep) {
            keep = false;
          }
          if (childOperation.done) {
            if (!childOperation.keep) {
              break;
            }
          } else {
            done = false;
          }
        }
        this.done = done;
        this.keep = keep;
      };
      return GroupOperation2;
    })(BaseOperation);
  var NamedGroupOperation =
    /** @class */
    (function (_super) {
      __extends(NamedGroupOperation2, _super);
      function NamedGroupOperation2(params2, owneryQuery, options, children, name) {
        var _this = _super.call(this, params2, owneryQuery, options, children) || this;
        _this.name = name;
        return _this;
      }
      return NamedGroupOperation2;
    })(GroupOperation);
  var QueryOperation =
    /** @class */
    (function (_super) {
      __extends(QueryOperation2, _super);
      function QueryOperation2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      QueryOperation2.prototype.next = function (item, key, parent, root, leaf) {
        this.childrenNext(item, key, parent, root, leaf);
      };
      return QueryOperation2;
    })(GroupOperation);
  var NestedOperation =
    /** @class */
    (function (_super) {
      __extends(NestedOperation2, _super);
      function NestedOperation2(keyPath, params2, owneryQuery, options, children) {
        var _this = _super.call(this, params2, owneryQuery, options, children) || this;
        _this.keyPath = keyPath;
        _this.propop = true;
        _this._nextNestedValue = function (value, key, owner, root, leaf) {
          _this.childrenNext(value, key, owner, root, leaf);
          return !_this.done;
        };
        return _this;
      }
      NestedOperation2.prototype.next = function (item, key, parent, root, leaf) {
        walkKeyPathValues(
          item,
          this.keyPath,
          this._nextNestedValue,
          0,
          key,
          parent,
          leaf !== false
        );
      };
      return NestedOperation2;
    })(GroupOperation);
  var createTester = function (a, compare) {
    if (a instanceof Function) {
      return a;
    }
    if (a instanceof RegExp) {
      return function (b) {
        var result = typeof b === "string" && a.test(b);
        a.lastIndex = 0;
        return result;
      };
    }
    var comparableA = comparable(a);
    return function (b) {
      return compare(comparableA, comparable(b));
    };
  };
  var EqualsOperation =
    /** @class */
    (function (_super) {
      __extends(EqualsOperation2, _super);
      function EqualsOperation2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      EqualsOperation2.prototype.init = function () {
        this._test = createTester(this.params, this.options.compare);
      };
      EqualsOperation2.prototype.next = function (item, key, parent) {
        if (!Array.isArray(parent) || parent.hasOwnProperty(key)) {
          if (this._test(item, key, parent)) {
            this.done = true;
            this.keep = true;
          }
        }
      };
      return EqualsOperation2;
    })(BaseOperation);
  var numericalOperationCreator = function (createNumericalOperation) {
    return function (params2, owneryQuery, options, name) {
      return createNumericalOperation(params2, owneryQuery, options, name);
    };
  };
  var numericalOperation = function (createTester2) {
    return numericalOperationCreator(function (params2, owneryQuery, options, name) {
      var typeofParams = typeof comparable(params2);
      var test = createTester2(params2);
      return new EqualsOperation(
        function (b) {
          var actualValue = coercePotentiallyNull(b);
          return typeof comparable(actualValue) === typeofParams && test(actualValue);
        },
        owneryQuery,
        options,
        name
      );
    });
  };
  var createNamedOperation = function (name, params2, parentQuery, options) {
    var operationCreator = options.operations[name];
    if (!operationCreator) {
      throwUnsupportedOperation(name);
    }
    return operationCreator(params2, parentQuery, options, name);
  };
  var throwUnsupportedOperation = function (name) {
    throw new Error("Unsupported operation: ".concat(name));
  };
  var containsOperation = function (query, options) {
    for (var key in query) {
      if (!Object.prototype.hasOwnProperty.call(query, key)) continue;
      if (options.operations.hasOwnProperty(key) || key.charAt(0) === "$") return true;
    }
    return false;
  };
  var createNestedOperation = function (keyPath, nestedQuery, parentKey, owneryQuery, options) {
    if (containsOperation(nestedQuery, options)) {
      var _a = createQueryOperations(nestedQuery, parentKey, options),
        selfOperations = _a[0],
        nestedOperations = _a[1];
      if (nestedOperations.length) {
        throw new Error("Property queries must contain only operations, or exact objects.");
      }
      return new NestedOperation(keyPath, nestedQuery, owneryQuery, options, selfOperations);
    }
    return new NestedOperation(keyPath, nestedQuery, owneryQuery, options, [
      new EqualsOperation(nestedQuery, owneryQuery, options),
    ]);
  };
  var createQueryOperation = function (query, owneryQuery, partialOptions) {
    if (owneryQuery === void 0) {
      owneryQuery = null;
    }
    if (partialOptions === void 0) {
      partialOptions = {};
    }
    var compare = getIgnoringObjectPrototype(partialOptions, "compare");
    var operations = getIgnoringObjectPrototype(partialOptions, "operations");
    var options = {
      compare: compare || equals,
      operations: Object.assign({}, operations || {}),
    };
    var _a = createQueryOperations(query, null, options),
      selfOperations = _a[0],
      nestedOperations = _a[1];
    var ops = [];
    if (selfOperations.length) {
      ops.push(new NestedOperation([], query, owneryQuery, options, selfOperations));
    }
    ops.push.apply(ops, nestedOperations);
    if (ops.length === 1) {
      return ops[0];
    }
    return new QueryOperation(query, owneryQuery, options, ops);
  };
  var createQueryOperations = function (query, parentKey, options) {
    var selfOperations = [];
    var nestedOperations = [];
    if (!isVanillaObject(query)) {
      selfOperations.push(new EqualsOperation(query, query, options));
      return [selfOperations, nestedOperations];
    }
    for (var key in query) {
      if (!Object.prototype.hasOwnProperty.call(query, key)) continue;
      if (options.operations.hasOwnProperty(key)) {
        var op = createNamedOperation(key, query[key], query, options);
        if (op) {
          if (!op.propop && parentKey && !options.operations[parentKey]) {
            throw new Error(
              "Malformed query. ".concat(key, " cannot be matched against property.")
            );
          }
        }
        if (op != null) {
          selfOperations.push(op);
        }
      } else if (key.charAt(0) === "$") {
        throwUnsupportedOperation(key);
      } else {
        nestedOperations.push(
          createNestedOperation(key.split("."), query[key], key, query, options)
        );
      }
    }
    return [selfOperations, nestedOperations];
  };
  var createOperationTester = function (operation) {
    return function (item, key, owner) {
      operation.reset();
      operation.next(item, key, owner);
      return operation.keep;
    };
  };
  var $Ne =
    /** @class */
    (function (_super) {
      __extends($Ne2, _super);
      function $Ne2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $Ne2.prototype.init = function () {
        this._test = createTester(this.params, this.options.compare);
      };
      $Ne2.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this.keep = true;
      };
      $Ne2.prototype.next = function (item, key, owner) {
        if (!isMissingArrayProperty(key, owner) && this._test(item)) {
          this.done = true;
          this.keep = false;
        }
      };
      return $Ne2;
    })(BaseOperation);
  var $ElemMatch =
    /** @class */
    (function (_super) {
      __extends($ElemMatch2, _super);
      function $ElemMatch2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $ElemMatch2.prototype.init = function () {
        if (!this.params || typeof this.params !== "object") {
          throw new Error("Malformed query. $elemMatch must by an object.");
        }
        this._queryOperation = createQueryOperation(this.params, this.owneryQuery, this.options);
      };
      $ElemMatch2.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this._queryOperation.reset();
      };
      $ElemMatch2.prototype.next = function (item, key, owner) {
        if (isArray(item)) {
          for (var i = 0, length_1 = item.length; i < length_1; i++) {
            this._queryOperation.reset();
            var child = item[i];
            this._queryOperation.next(child, i, item, false);
            this.keep = this.keep || this._queryOperation.keep;
          }
          this.done = this.keep || !isObject(owner);
        } else {
          this.done = false;
          this.keep = false;
        }
      };
      return $ElemMatch2;
    })(BaseOperation);
  var $Not =
    /** @class */
    (function (_super) {
      __extends($Not2, _super);
      function $Not2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $Not2.prototype.init = function () {
        this._queryOperation = createQueryOperation(this.params, this.owneryQuery, this.options);
      };
      $Not2.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this._queryOperation.reset();
      };
      $Not2.prototype.next = function (item, key, owner, root, leaf) {
        this._queryOperation.next(item, key, owner, root, leaf);
        this.done = this._queryOperation.done;
        this.keep = !this._queryOperation.keep;
      };
      return $Not2;
    })(BaseOperation);
  var $Size =
    /** @class */
    (function (_super) {
      __extends($Size2, _super);
      function $Size2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $Size2.prototype.init = function () {};
      $Size2.prototype.next = function (item) {
        if (isArray(item) && item.length === this.params) {
          this.done = true;
          this.keep = true;
        }
      };
      return $Size2;
    })(BaseOperation);
  var assertGroupNotEmpty = function (values) {
    if (values.length === 0) {
      throw new Error("$and/$or/$nor must be a nonempty array");
    }
  };
  var $Or =
    /** @class */
    (function (_super) {
      __extends($Or2, _super);
      function $Or2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = false;
        return _this;
      }
      $Or2.prototype.init = function () {
        var _this = this;
        assertGroupNotEmpty(this.params);
        this._ops = this.params.map(function (op) {
          return createQueryOperation(op, null, _this.options);
        });
      };
      $Or2.prototype.reset = function () {
        this.done = false;
        this.keep = false;
        for (var i = 0, length_2 = this._ops.length; i < length_2; i++) {
          this._ops[i].reset();
        }
      };
      $Or2.prototype.next = function (item, key, owner, root, leaf) {
        var done = false;
        var success = false;
        for (var i = 0, length_3 = this._ops.length; i < length_3; i++) {
          var op = this._ops[i];
          op.next(item, key, owner, root, leaf);
          if (op.keep) {
            done = true;
            success = op.keep;
            break;
          }
        }
        this.keep = success;
        this.done = done;
      };
      return $Or2;
    })(BaseOperation);
  var $Nor =
    /** @class */
    (function (_super) {
      __extends($Nor2, _super);
      function $Nor2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = false;
        return _this;
      }
      $Nor2.prototype.next = function (item, key, owner, root, leaf) {
        _super.prototype.next.call(this, item, key, owner, root, leaf);
        this.keep = !this.keep;
      };
      return $Nor2;
    })($Or);
  var $In =
    /** @class */
    (function (_super) {
      __extends($In2, _super);
      function $In2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $In2.prototype.init = function () {
        var _this = this;
        var params2 = Array.isArray(this.params) ? this.params : [this.params];
        this._testers = params2.map(function (value) {
          if (containsOperation(value, _this.options)) {
            throw new Error("cannot nest $ under ".concat(_this.name.toLowerCase()));
          }
          return createTester(value, _this.options.compare);
        });
      };
      $In2.prototype.next = function (item, key, owner) {
        if (isMissingArrayProperty(key, owner)) {
          return;
        }
        var done = false;
        var success = false;
        for (var i = 0, length_4 = this._testers.length; i < length_4; i++) {
          var test = this._testers[i];
          if (test(item)) {
            done = true;
            success = true;
            break;
          }
        }
        this.keep = success;
        this.done = done;
      };
      return $In2;
    })(BaseOperation);
  var $Nin =
    /** @class */
    (function (_super) {
      __extends($Nin2, _super);
      function $Nin2(params2, ownerQuery, options, name) {
        var _this = _super.call(this, params2, ownerQuery, options, name) || this;
        _this.propop = true;
        _this._in = new $In(params2, ownerQuery, options, name);
        return _this;
      }
      $Nin2.prototype.next = function (item, key, owner, root) {
        this._in.next(item, key, owner);
        if (this._in.keep) {
          this.keep = false;
          this.done = true;
        }
      };
      $Nin2.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this.keep = true;
        this._in.reset();
      };
      return $Nin2;
    })(BaseOperation);
  var $Exists =
    /** @class */
    (function (_super) {
      __extends($Exists2, _super);
      function $Exists2() {
        var _this = (_super !== null && _super.apply(this, arguments)) || this;
        _this.propop = true;
        return _this;
      }
      $Exists2.prototype.reset = function () {
        _super.prototype.reset.call(this);
        this.keep = !this.params;
      };
      $Exists2.prototype.next = function (item, key, owner, root, leaf) {
        if (
          leaf &&
          (owner == null ? item !== void 0 : Object.prototype.hasOwnProperty.call(owner, key))
        ) {
          this.done = true;
          this.keep = Boolean(this.params);
        }
      };
      return $Exists2;
    })(BaseOperation);
  var $And =
    /** @class */
    (function (_super) {
      __extends($And2, _super);
      function $And2(params2, owneryQuery, options, name) {
        var _this =
          _super.call(
            this,
            params2,
            owneryQuery,
            options,
            params2.map(function (query) {
              return createQueryOperation(query, owneryQuery, options);
            }),
            name
          ) || this;
        _this.propop = false;
        assertGroupNotEmpty(params2);
        return _this;
      }
      $And2.prototype.next = function (item, key, owner, root, leaf) {
        this.childrenNext(item, key, owner, root, leaf);
      };
      return $And2;
    })(NamedGroupOperation);
  var $All =
    /** @class */
    (function (_super) {
      __extends($All2, _super);
      function $All2(params2, owneryQuery, options, name) {
        var _this =
          _super.call(
            this,
            params2,
            owneryQuery,
            options,
            params2.map(function (query) {
              return createQueryOperation(query, owneryQuery, options);
            }),
            name
          ) || this;
        _this.propop = true;
        return _this;
      }
      $All2.prototype.next = function (item, key, owner, root, leaf) {
        this.childrenNext(item, key, owner, root, leaf);
      };
      return $All2;
    })(NamedGroupOperation);
  var $eq = function (params2, owneryQuery, options) {
    return new EqualsOperation(params2, owneryQuery, options);
  };
  var $ne = function (params2, owneryQuery, options, name) {
    return new $Ne(params2, owneryQuery, options, name);
  };
  var $or = function (params2, owneryQuery, options, name) {
    return new $Or(params2, owneryQuery, options, name);
  };
  var $nor = function (params2, owneryQuery, options, name) {
    return new $Nor(params2, owneryQuery, options, name);
  };
  var $elemMatch = function (params2, owneryQuery, options, name) {
    return new $ElemMatch(params2, owneryQuery, options, name);
  };
  var $nin = function (params2, owneryQuery, options, name) {
    return new $Nin(params2, owneryQuery, options, name);
  };
  var $in = function (params2, owneryQuery, options, name) {
    return new $In(params2, owneryQuery, options, name);
  };
  var $lt = numericalOperation(function (params2) {
    return function (b) {
      return b != null && b < params2;
    };
  });
  var $lte = numericalOperation(function (params2) {
    return function (b) {
      return b === params2 || b <= params2;
    };
  });
  var $gt = numericalOperation(function (params2) {
    return function (b) {
      return b != null && b > params2;
    };
  });
  var $gte = numericalOperation(function (params2) {
    return function (b) {
      return b === params2 || b >= params2;
    };
  });
  var $mod = function (_a, owneryQuery, options) {
    var mod = _a[0],
      equalsValue = _a[1];
    return new EqualsOperation(
      function (b) {
        return comparable(b) % mod === equalsValue;
      },
      owneryQuery,
      options
    );
  };
  var $exists = function (params2, owneryQuery, options, name) {
    return new $Exists(params2, owneryQuery, options, name);
  };
  var $regex = function (pattern, owneryQuery, options) {
    return new EqualsOperation(
      new RegExp(
        pattern,
        Object.prototype.hasOwnProperty.call(owneryQuery, "$options")
          ? owneryQuery.$options
          : void 0
      ),
      owneryQuery,
      options
    );
  };
  var $not = function (params2, owneryQuery, options, name) {
    return new $Not(params2, owneryQuery, options, name);
  };
  var typeAliases = {
    number: function (v) {
      return typeof v === "number";
    },
    string: function (v) {
      return typeof v === "string";
    },
    bool: function (v) {
      return typeof v === "boolean";
    },
    array: function (v) {
      return Array.isArray(v);
    },
    null: function (v) {
      return v === null;
    },
    timestamp: function (v) {
      return v instanceof Date;
    },
  };
  var $type = function (clazz, owneryQuery, options) {
    return new EqualsOperation(
      function (b) {
        if (typeof clazz === "string") {
          if (!Object.prototype.hasOwnProperty.call(typeAliases, clazz)) {
            throw new Error("Type alias does not exist");
          }
          return typeAliases[clazz](b);
        }
        return b != null ? b instanceof clazz || b.constructor === clazz : false;
      },
      owneryQuery,
      options
    );
  };
  var $and = function (params2, ownerQuery, options, name) {
    return new $And(params2, ownerQuery, options, name);
  };
  var $all = function (params2, ownerQuery, options, name) {
    return new $All(params2, ownerQuery, options, name);
  };
  var $size = function (params2, ownerQuery, options) {
    return new $Size(params2, ownerQuery, options, "$size");
  };
  var $options = function () {
    return null;
  };
  var isCSPEnabled = function () {
    try {
      return Boolean(process.env.CSP_ENABLED);
    } catch (e) {
      return false;
    }
  };
  var $where = function (params2, ownerQuery, options) {
    var test;
    if (isFunction(params2)) {
      test = params2;
    } else if (!isCSPEnabled()) {
      test = new Function("obj", "return " + params2);
    } else {
      throw new Error('In CSP mode, sift does not support strings in "$where" condition');
    }
    return new EqualsOperation(
      function (b) {
        return test.bind(b)(b);
      },
      ownerQuery,
      options
    );
  };
  var defaultOperations = /* @__PURE__ */ Object.freeze({
    __proto__: null,
    $Size,
    $all,
    $and,
    $elemMatch,
    $eq,
    $exists,
    $gt,
    $gte,
    $in,
    $lt,
    $lte,
    $mod,
    $ne,
    $nin,
    $nor,
    $not,
    $options,
    $or,
    $regex,
    $size,
    $type,
    $where,
  });
  var createDefaultQueryOperation = function (query, ownerQuery, options) {
    if (options === void 0) {
      options = {};
    }
    return createQueryOperation(query, ownerQuery, {
      compare: getIgnoringObjectPrototype(options, "compare"),
      operations: Object.assign(
        {},
        defaultOperations,
        getIgnoringObjectPrototype(options, "operations") || {}
      ),
    });
  };
  var createDefaultQueryTester = function (query, options) {
    if (options === void 0) {
      options = {};
    }
    var op = createDefaultQueryOperation(query, null, options);
    return createOperationTester(op);
  };

  // src/data/fetch.js
  async function fetchDataJson(file) {
    let repos = {};
    if (file.repo) {
      repos = file.repo;
    } else {
      repos = _dekeku.repo;
    }
    const { username, repo } = repos;
    const infoFile = file.file.split(".");
    const fileName = infoFile.shift();
    const path = infoFile;
    console.log("Dekeku Memuat: ", file.nama);
    const url = `https://raw.githubusercontent.com/${username}/${repo}/refs/heads/main/assets/data/${fileName}.json?t=${Date.now()}`;
    try {
      const response = await fetch(url);
      if (!response.ok) return {};
      try {
        const data = await response.json();
        let target = data;
        if (path.length > 0) {
          for (let i = 0; i < path.length; i++) {
            if (!target[path[i]]) {
              target[path[i]] = {};
            }
            target = target[path[i]];
          }
        }
        if (isNonEmptyObject(file.filter)) {
          target = target.filter(createDefaultQueryTester(file.filter));
        }
        if (file.obj) {
          target = target[0];
        }
        return target;
      } catch (err) {
        console.error(`Gagal parse JSON dari ${url}:`, err);
        return {};
      }
    } catch (err) {
      console.error(`Gagal fetch ${url}:`, err);
      return {};
    }
  }
  async function loadAllData(force = false) {
    _dekeku.dataJson = _dekeku.dataJson || {};
    _dekeku.dataJson.ready = false;
    for (const file of _dekeku.daftarJson) {
      if (!force && _dekeku.dataJson[file.nama]) {
        continue;
      }
      try {
        const data = await fetchDataJson(file);
        _dekeku.dataJson[file.nama] = data;
      } catch (err) {
        console.error(`Error memuat ${file}:`, err);
      }
    }
    _dekeku.dataJson.ready = true;
  }
  function setDataJson(file, data) {
    const infoFile = file.file.split(".");
    const fileName = infoFile.shift();
    const path = infoFile;
    console.log("Dekeku Set: ", fileName);
    try {
      let target = data;
      if (path.length > 0) {
        for (let i = 0; i < path.length; i++) {
          if (!target[path[i]]) {
            target[path[i]] = {};
          }
          target = target[path[i]];
        }
      }
      if (isNonEmptyObject(file.filter)) {
        target = target.filter(createDefaultQueryTester(file.filter));
      }
      if (file.obj) {
        target = target[0];
      }
      _dekeku.dataJson[file.nama] = target;
      return true;
    } catch (err) {
      console.error(`Error set data ${fileName}:`, err);
      return false;
    }
  }

  // src/form/whatsapp.js
  async function handleWhatsAppFormSubmit(form) {
    const keterangan = form.dataset.keterangan || "";
    const heading = keterangan
      ? `*${keterangan.toUpperCase()}*

`
      : "";
    const fields = form.querySelectorAll("input[name], textarea[name], select[name]");
    let pesan = heading;
    fields.forEach((field) => {
      const name = field.name;
      const label = name.replace(/[_-]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
      const value = field.value.trim();
      if (value) {
        pesan += `${label}: ${value}
`;
      }
    });
    const waURL = `https://wa.me/${_dekeku.repo.waAdmin}?text=${encodeURIComponent(pesan)}`;
    window.open(waURL, "_blank");
  }
  async function handleCustomWhatsAppFormSubmit(form) {
    const keterangan = form.dataset.keterangan || "";
    const kontak = form.dataset.kontak || "6285161517176";
    const heading = keterangan
      ? `*${keterangan.toUpperCase()}*

`
      : "";
    const fields = form.querySelectorAll("input[name], textarea[name], select[name]");
    let pesan = heading;
    fields.forEach((field) => {
      const name = field.name;
      const label = name.replace(/[_-]/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
      const value = field.value.trim();
      if (value) {
        pesan += `${label}: ${value}
`;
      }
    });
    const waURL = `https://wa.me/${kontak}?text=${encodeURIComponent(pesan)}`;
    window.open(waURL, "_blank");
  }

  // src/form/localStorage.js
  async function localStorageFormHandler(form) {
    if (!form) return;
    const storageKey = form.dataset.nama || "tamuUndangan";
    const scema = JSON.parse(form.dataset.scema || "{}");
    const proxy = form.dataset.dekeku_proxy;
    const formData = {};
    for (const key in scema) {
      const type = scema[key];
      let value = form.elements[key]?.value?.trim();
      if (!value) {
        return showAlert(`${key} harus diisi!`, "error");
      }
      formData[key] =
        type === "array"
          ? value
              .split(",")
              .map((v) => v.trim())
              .filter((v) => v)
          : value;
    }
    let data = JSON.parse(localStorage.getItem(storageKey)) || [];
    const arrayKeys = Object.keys(scema).filter((k) => scema[k] === "array");
    function cartesian(arrays) {
      return arrays.reduce((a, b) => a.flatMap((d) => b.map((e) => [...d, e])), [[]]);
    }
    const arrayValues = arrayKeys.map((k) => formData[k]);
    const combinations = cartesian(arrayValues);
    combinations.forEach((comb) => {
      const newItem = {};
      let i = 0;
      for (const key in scema) {
        newItem[key] = scema[key] === "array" ? comb[i++] : formData[key];
      }
      const exists = data.some((d) => Object.keys(scema).every((k) => d[k] === newItem[k]));
      if (!exists) data.push(newItem);
    });
    localStorage.setItem(storageKey, JSON.stringify(data));
    if (proxy) {
      _dekeku.proxy[proxy].value = true;
    }
    if (typeof showAlert === "function") {
      showAlert("Berhasil menambahkan data!", "success");
    } else {
      alert("Berhasil menambahkan data!");
    }
    setTimeout(() => form.reset(), 100);
  }

  // src/whatsapp/kirimPesan.js
  var templateUndangan = {
    pernikahan: ({ namaTamu, link, pengundang }) =>
      `
Assalamu\u2019alaikum Warahmatullahi Wabarakatuh.

Dengan memohon rahmat dan ridho Allah SWT, kami mengundang ${namaTamu} untuk menghadiri acara pernikahan kami.

Link Undangan:
${link}

Merupakan kehormatan dan kebahagiaan bagi kami apabila berkenan hadir dan memberikan doa restu.

Wassalamu\u2019alaikum Warahmatullahi Wabarakatuh.

Hormat kami,
${pengundang}
`.trim(),
    khitanan: ({ namaTamu, link, pengundang }) =>
      `
Assalamu\u2019alaikum Warahmatullahi Wabarakatuh.

Dengan izin Allah SWT, kami mengundang ${namaTamu} untuk menghadiri acara khitanan putra/putri kami.

Link Undangan:
${link}

Merupakan kebahagiaan bagi kami apabila berkenan hadir dan memberikan doa restu.

Wassalamu\u2019alaikum Warahmatullahi Wabarakatuh.

Hormat kami,
${pengundang}
`.trim(),
  };
  function buttonWhatsAppUndangan(button) {
    const namaTamu = button.dataset.nama || "Tamu";
    const link = button.dataset.link || "#";
    const pengundang = button.dataset.pengundang;
    const jenisAcara = button.dataset.acara || "pernikahan";
    const templateFn = templateUndangan[jenisAcara] || templateUndangan.pernikahan;
    const pesan = templateFn({ namaTamu, link, pengundang });
    const waNumber = button.dataset.kontak || "";
    const waURL = `https://wa.me/${waNumber}?text=${encodeURIComponent(pesan)}`;
    window.open(waURL, "_blank");
  }
  function handleChatOrder(button) {
    try {
      const dataAttr = button.dataset.produk;
      const nomorWA = (button.dataset.kontak || "").replace(/\D/g, "");
      if (!dataAttr || !nomorWA) {
        console.warn("Data produk atau nomor WA tidak ada");
        return;
      }
      let produk;
      try {
        produk = JSON.parse(dataAttr);
      } catch (err) {
        console.error("JSON produk tidak valid:", err);
        return;
      }
      let pesan = "Hallo, saya ingin memesan produk berikut:\n\n";
      for (const [key, value] of Object.entries(produk)) {
        pesan += `${key.charAt(0).toUpperCase() + key.slice(1)}: ${value}
`;
      }
      const encodedPesan = encodeURIComponent(pesan.trim());
      window.open(`https://wa.me/${nomorWA}?text=${encodedPesan}`, "_blank");
    } catch (err) {
      console.error("handleChatOrder error:", err);
    }
  }

  // src/crypto/aesgcm.js
  async function importKeyAESGCM(secret) {
    const rawKey = new TextEncoder().encode(secret.padEnd(32, "_"));
    return await crypto.subtle.importKey("raw", rawKey, { name: "AES-GCM" }, false, [
      "encrypt",
      "decrypt",
    ]);
  }
  async function encryptAESGCM(text, secret) {
    const key = await importKeyAESGCM(secret);
    const iv = crypto.getRandomValues(new Uint8Array(12));
    const encodedText = new TextEncoder().encode(text);
    const encrypted = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, encodedText);
    const combined = new Uint8Array(iv.length + encrypted.byteLength);
    combined.set(iv, 0);
    combined.set(new Uint8Array(encrypted), iv.length);
    return btoa(String.fromCharCode(...combined));
  }

  // src/utils/commit.js
  async function getEncryptedPayload(data, urlApi) {
    const tokenRes = await fetch(`${urlApi}/token`);
    const tokenData = await tokenRes.json();
    if (!tokenData?.token || !tokenData?.key) {
      throw new Error("Token atau kunci tidak valid.");
    }
    const dataEn = await encryptAESGCM(JSON.stringify(data), tokenData.key);
    return { token: tokenData.token, data: dataEn };
  }

  // src/form/github.js
  async function handleGithubPostFormSubmit(form) {
    try {
      const fileKey = form.dataset.file;
      if (!fileKey) return _dekeku.function.showAlert("Data-file tidak ditemukan", "error");
      let data;
      try {
        data = getDataForm(form);
      } catch (err) {
        if (err.message) {
          return _dekeku.function.showAlert(err.message, "error");
        }
      }
      _dekeku.function.showAlert("Mengirim data", "info");
      const res = await fetch(`${_dekeku.urlApi}/gh/data?action=post`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ detailFile: fileKey, newData: data }),
      });
      const resJson = await res.json();
      if (res.ok) {
        _dekeku.function.showAlert("Data Berhasil Dikirim", "success");
        let file = _dekeku.daftarJson.filter((item) => item.file === fileKey)[0];
        let setItem = _dekeku.function.setDataJson(file, resJson.data);
        if (setItem) {
          _dekeku.proxy.saveDekeku.value = true;
        }
        if (form.dataset.dekeku_proxy) {
          _dekeku.proxy[file.nama].value = true;
        }
      } else {
        _dekeku.function.showAlert(resJson.message || "Gagal mengirim data", "error");
      }
    } catch (err) {
      console.error("Error handleGithubPostFormSubmit:", err);
    }
  }
  async function handleGithubUpdateFormSubmit(form) {
    try {
      const fileKey = form.dataset.file;
      const fileFilter = form.dataset.filter;
      if (!fileKey) return _dekeku.function.showAlert("data-file belum di setting", "error");
      if (!fileFilter) return _dekeku.function.showAlert("data-filter belum di setting", "error");
      const query = JSON.parse(fileFilter);
      let data;
      try {
        data = getDataForm(form);
      } catch (err) {
        if (err.message) {
          return _dekeku.function.showAlert(err.message, "error");
        }
      }
      _dekeku.function.showAlert("Mengirim data", "info");
      const res = await fetch(`${_dekeku.urlApi}/gh/data?action=update`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ detailFile: fileKey, newData: data, query }),
      });
      const resJson = await res.json();
      if (res.ok) {
        _dekeku.function.showAlert("Data Berhasil Dikirim", "success");
        let file = _dekeku.daftarJson.filter((item) => item.file === fileKey)[0];
        let setItem = _dekeku.function.setDataJson(file, resJson.data);
        if (setItem) {
          _dekeku.proxy.saveDekeku.value = true;
        }
        if (form.dataset.dekeku_proxy) {
          _dekeku.proxy[file.nama].value = true;
        }
      } else {
        _dekeku.function.showAlert(resJson.message || "Gagal mengirim data", "error");
      }
    } catch (err) {
      console.error("Error handleGithubPostFormSubmit:", err);
    }
  }
  async function handleDaftarFormSubmit(form) {
    const data = getDataForm(form);
    if (!data.username || !data.password || !data.confirm_password) {
      return _dekeku.function.showAlert("Semua field wajib diisi", "error");
    }
    data.username = data.username.toLowerCase();
    if (!/^[a-z0-9_]{3,20}$/.test(data.username)) {
      return _dekeku.function.showAlert(
        "Username harus 3\u201320 karakter, huruf kecil, angka, atau underscore",
        "error"
      );
    }
    if (
      !/^.{8,20}$/.test(data.password) ||
      !/[A-Z]/.test(data.password) ||
      !/[a-z]/.test(data.password) ||
      !/[0-9]/.test(data.password) ||
      !/[!@#\$%\^\&\*]/.test(data.password)
    ) {
      return _dekeku.function.showAlert(
        "Password min 8 karakter dan mengandung huruf besar, kecil, angka, dan simbol.",
        "error"
      );
    }
    if (data.password !== data.confirm_password) {
      return _dekeku.function.showAlert("Password dan konfirmasi tidak sama", "error");
    }
    try {
      const payload = await getEncryptedPayload(data, _dekeku.urlApi);
      const res = await fetch(`${_dekeku.urlApi}/register`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const response = await res.json();
      if (!res.ok) {
        _dekeku.function.showAlert(response.error || "Gagal mendaftar", "error");
      } else {
        localStorage.setItem("user", JSON.stringify(response.data));
        notifySuccess("Pendaftaran berhasil!", "./");
      }
    } catch (err) {
      console.error("Gagal daftar:", err);
      _dekeku.function.showAlert("Pendaftaran gagal", "error");
    }
  }
  async function handleMasukFormSubmit(form) {
    const data = getDataForm(form);
    if (!data.username || !data.password) {
      return _dekeku.function.showAlert("Username dan password wajib diisi", "error");
    }
    data.username = data.username.toLowerCase();
    try {
      const payload = await getEncryptedPayload(data, _dekeku.urlApi);
      const response = await fetch(`${_dekeku.urlApi}/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const result = await response.json();
      if (response.ok && result.success) {
        localStorage.setItem("user", JSON.stringify(result.data));
        notifySuccess("Login berhasil!", "./");
      } else {
        _dekeku.function.showAlert(result.error || "Login gagal", "error");
      }
    } catch (err) {
      console.error("Gagal login:", err);
      _dekeku.function.showAlert("Terjadi kesalahan saat login", "error");
    }
  }
  function validateRequiredField(form, field, rawKey, value) {
    if (!field || !field.hasAttribute("data-required")) return;
    let isEmpty = false;
    if (field.type === "checkbox") {
      isEmpty = !field.checked;
    } else if (field.type === "radio") {
      const checked = form.querySelector(`[name="${rawKey}"]:checked`);
      isEmpty = !checked;
    } else {
      isEmpty = value === "" || value === null;
    }
    if (isEmpty) {
      const err = new Error(`${rawKey} wajib diisi`);
      err.field = rawKey;
      err.code = "REQUIRED_FIELD_EMPTY";
      throw err;
    }
  }
  function resetFieldValue(field) {
    if (field && !(field.tagName === "INPUT" && field.type === "hidden")) {
      field.value = "";
    }
  }
  function normalizeKey(rawKey) {
    return rawKey.endsWith("[]") ? rawKey.slice(0, -2) : rawKey;
  }
  function getDataForm(form) {
    const fd = new FormData(form);
    const obj = {};
    for (const [rawKey, value] of fd.entries()) {
      const field = form.querySelector(`[name="${rawKey}"]`);
      if (field && field.hasAttribute("data-ignore")) continue;
      if (field && field.dataset.type === "timestamp") {
        obj[rawKey] = /* @__PURE__ */ new Date().toISOString();
        continue;
      }
      const key = normalizeKey(rawKey);
      const isArrayField =
        rawKey.endsWith("[]") || (field && field.type === "checkbox") || (field && field.multiple);
      validateRequiredField(form, field, rawKey, value);
      if (field && field.tagName === "SELECT" && field.multiple) {
        obj[key] = Array.from(field.selectedOptions).map((opt) => opt.value);
        continue;
      }
      if (!(key in obj)) {
        obj[key] = isArrayField ? [value] : value;
      } else if (Array.isArray(obj[key])) {
        obj[key].push(value);
      } else {
        obj[key] = [obj[key], value];
      }
      resetFieldValue(field);
    }
    form.querySelectorAll("[name][data-required]").forEach((el) => {
      const key = normalizeKey(el.name);
      if (!(key in obj)) {
        validateRequiredField(form, el, key, null);
      }
    });
    const checkboxNames = new Set(
      Array.from(form.querySelectorAll('input[type="checkbox"][name]'))
        .filter((el) => !el.hasAttribute("data-ignore"))
        .map((el) => normalizeKey(el.name))
    );
    checkboxNames.forEach((name) => {
      if (!(name in obj)) obj[name] = [];
    });
    form.querySelectorAll("[name][data-default]").forEach((el) => {
      const key = normalizeKey(el.name);
      if (!obj[key] || obj[key].length === 0) {
        obj[key] = el.getAttribute("data-default");
      }
    });
    return obj;
  }
  function notifySuccess(message, redirectTo = null) {
    _dekeku.function.showAlert(message, "success");
    if (redirectTo) window.location.replace(redirectTo);
  }

  // src/form/utils.js
  function passwordToggle() {
    document.querySelectorAll(".toggle-password").forEach((button) => {
      button.addEventListener("click", () => {
        const input = button.closest(".input-group").querySelector("input");
        const icon = button.querySelector("i");
        const isHidden = input.type === "password";
        input.type = isHidden ? "text" : "password";
        icon.classList.toggle("fa-eye", !isHidden);
        icon.classList.toggle("fa-eye-slash", isHidden);
      });
    });
  }

  // src/dom/dataBinding.js
  var FORM_HANDLERS = {
    "github-post": handleGithubPostFormSubmit,
    "github-update": handleGithubUpdateFormSubmit,
    whatsapp: handleWhatsAppFormSubmit,
    "custom-whatsapp": handleCustomWhatsAppFormSubmit,
    "button-whatsapp-undangan": buttonWhatsAppUndangan,
    localStorage: localStorageFormHandler,
    daftar: handleDaftarFormSubmit,
    masuk: handleMasukFormSubmit,
  };
  var EVENT_HANDLERS = {
    click: {
      "button-whatsapp-undangan": buttonWhatsAppUndangan,
      "button-whatsapp-order": handleChatOrder,
    },
  };
  var dataAttributeHandlers = {
    aksi: Object.fromEntries(
      Object.entries(FORM_HANDLERS).map(([key, handler]) => [
        key,
        async (el) => {
          el.addEventListener("submit", async (e) => {
            e.preventDefault();
            try {
              await handler(el);
            } catch (err) {
              console.error(`Gagal menjalankan aksi '${key}' pada elemen:`, el, err);
            }
          });
          if (el.querySelector(".toggle-password")) {
            try {
              passwordToggle();
            } catch (err) {
              console.warn("Gagal menjalankan passwordToggle:", err);
            }
          }
        },
      ])
    ),
    variabel: {
      "link-wa": (el) => {
        try {
          if (!_dekeku?.repo?.waAdmin) {
            throw new Error("Nomor WA belum tersedia di _dekeku.repo.waAdmin");
          }
          el.setAttribute("href", `https://wa.me/${_dekeku.repo.waAdmin}`);
          el.setAttribute("target", "_blank");
        } catch (err) {
          console.warn("Gagal menetapkan data-variabel 'link-wa':", err);
        }
      },
    },
  };
  function bindDataAttributes(context = document) {
    Object.keys(dataAttributeHandlers).forEach((attrName) => {
      const selector = `[data-${attrName}]:not([data-${attrName}-bound])`;
      context.querySelectorAll(selector).forEach((el) => {
        const value = el.dataset[attrName];
        const handler = dataAttributeHandlers[attrName]?.[value];
        if (typeof handler === "function") {
          try {
            handler(el);
            el.setAttribute(`data-${attrName}-bound`, "true");
          } catch (err) {
            console.error(`Error memproses data-${attrName}="${value}" pada elemen:`, el, err);
          }
        } else {
          console.warn(`Handler tidak ditemukan untuk data-${attrName}="${value}"`);
        }
      });
    });
  }
  function bindDataEventAttributes(context = document) {
    Object.keys(EVENT_HANDLERS).forEach((eventName) => {
      const selector = `[data-event_${eventName}]:not([data-event_${eventName}-bound])`;
      context.querySelectorAll(selector).forEach((el) => {
        const value = el.dataset[`event_${eventName}`];
        const handler = EVENT_HANDLERS[eventName]?.[value];
        if (typeof handler === "function") {
          try {
            el.addEventListener(eventName, (e) => handler(el, e));
            el.setAttribute(`data-event_${eventName}-bound`, "true");
          } catch (err) {
            console.error(
              `Error memproses data-event_${eventName}="${value}" pada elemen:`,
              el,
              err
            );
          }
        } else {
          console.warn(`Handler tidak ditemukan untuk data-event_${eventName}="${value}"`);
        }
      });
    });
  }
  function observerDataAttributes() {
    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) {
            if (node.matches?.("[data-aksi], [data-variabel]")) {
              bindDataAttributes(node.parentElement || node);
            } else if (node.querySelectorAll) {
              bindDataAttributes(node);
            }
            if (node.matches?.("[data-event_click]")) {
              bindDataEventAttributes(node.parentElement || node);
            } else if (node.querySelectorAll) {
              bindDataEventAttributes(node);
            }
          }
        });
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // src/utils/urlParams.js
  function encodeUrlSafe(str) {
    return btoa(str).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }
  function decodeUrlSafe(str) {
    const base64 = str
      .replace(/-/g, "+")
      .replace(/_/g, "/")
      .padEnd(str.length + ((4 - (str.length % 4)) % 4), "=");
    return atob(base64);
  }
  function writeURLParams(obj) {
    try {
      const jsonString = JSON.stringify(obj);
      const encoded = encodeUrlSafe(jsonString);
      const params2 = new URLSearchParams(window.location.search);
      params2.set("d", encoded);
      const newURL = `${window.location.pathname}?${params2.toString()}`;
      history.replaceState(null, "", newURL);
    } catch (err) {
      console.error("Gagal encode URL params:", err);
    }
  }
  function readURLParams() {
    const params2 = new URLSearchParams(window.location.search);
    const encoded = params2.get("d");
    if (!encoded) return {};
    try {
      const decoded = decodeUrlSafe(encoded);
      return JSON.parse(decoded);
    } catch (err) {
      console.error("Gagal decode URL params:", err);
      return {};
    }
  }
  function getParam(key) {
    const params2 = new URLSearchParams(window.location.search);
    return params2.get(key);
  }
  function getParams() {
    const params2 = new URLSearchParams(window.location.search);
    const obj = {};
    for (const [key, value] of params2.entries()) {
      obj[key] = value;
    }
    return obj;
  }
  function setParam(key, value, replace = true) {
    const url = new URL(window.location.href);
    url.searchParams.set(key, value);
    if (replace) {
      history.replaceState(null, "", url.toString());
    } else {
      history.pushState(null, "", url.toString());
    }
  }
  function setParams(obj, replace = true) {
    const url = new URL(window.location.href);
    for (const [key, value] of Object.entries(obj)) {
      url.searchParams.set(key, value);
    }
    if (replace) {
      history.replaceState(null, "", url.toString());
    } else {
      history.pushState(null, "", url.toString());
    }
  }
  function deleteParam(key, replace = true) {
    const url = new URL(window.location.href);
    url.searchParams.delete(key);
    if (replace) {
      history.replaceState(null, "", url.toString());
    } else {
      history.pushState(null, "", url.toString());
    }
  }
  var params = {
    writeURLParams,
    readURLParams,
    getParam,
    getParams,
    setParam,
    setParams,
    deleteParam,
  };
  var urlParams_default = params;

  // src/dekeku.js
  if (!window._dekeku) window._dekeku = {};
  var _dekeku2 = window._dekeku;
  var dekeku_default = _dekeku2;
  var dekekuFunction = {
    waitForCondition,
    loadAllData,
    pushUniqueObj,
    writeURLParams,
    readURLParams,
    setDataJson,
    showAlert: showAlert2,
    makeFlagProxy,
    initDekeku,
    waitUntilTrue,
    updateDataAtt,
    flattenWithPrefix,
    params: urlParams_default,
  };
  var DEV_HOSTS = ["localhost", "127.0.0.1"];
  var DEV_API = "http://127.0.0.1:8787";
  var PROD_API = "https://api.dekeku.my.id";
  function getEnvironment() {
    const host = location.hostname;
    const isDev = DEV_HOSTS.includes(host);
    const urlApi = isDev ? DEV_API : PROD_API;
    return { isDev, urlApi, host };
  }
  async function init() {
    urwah();
    const cachedDekeku = getDekeku();
    if (cachedDekeku) {
      console.log("Memuat dekeku dari cache");
      Object.assign(_dekeku2, cachedDekeku);
    } else {
      console.log("Memuat dekeku dari server");
      _dekeku2.repo = await initConfig();
    }
    const { isDev, urlApi } = getEnvironment();
    _dekeku2.devMode = isDev;
    _dekeku2.urlApi = urlApi;
    _dekeku2.daftarJson = Array.isArray(_dekeku2.daftarJson) ? _dekeku2.daftarJson : [];
    _dekeku2.prosesJs = Number.isFinite(_dekeku2.prosesJs) ? _dekeku2.prosesJs : 0;
    for (const [key, fn] of Object.entries(dekekuFunction)) {
      if (typeof fn === "function") {
        _dekeku2.function ?? (_dekeku2.function = {});
        _dekeku2.function[key] = fn;
      }
    }
    _dekeku2.proxy = {};
    _dekeku2.proxy.loadFile = makeFlagProxy(loadAllData);
    _dekeku2.proxy.saveDekeku = makeFlagProxy(saveDekeku);
    console.log(_dekeku2.devMode ? "Huff.. \u{1F6E0}\uFE0F" : "Yatta!..\u{1F680}");
  }
  function selesai() {
    const finalize = () => {
      _dekeku2.prosesJs = 0;
      _dekeku2.proxy.saveDekeku.value = true;
      hideLoader();
    };
    waitForCondition(() => _dekeku2.prosesJs === 0, finalize, {
      interval: 100,
      timeout: 5e3,
      onTimeout: () => {
        console.warn("hideLoader() dijalankan paksa karena proses terlalu lama.");
        finalize();
      },
    });
  }
  function initDekeku() {
    _dekeku2.prosesJs += 1;
    gtag();
    bindDataAttributes();
    observerDataAttributes();
    _dekeku2.prosesJs -= 1;
    selesai();
  }
  document.addEventListener("DOMContentLoaded", async () => {
    await init();
    _dekeku2.ready = true;
  });
  return __toCommonJS(dekeku_exports);
})();
window.dekeku = DEKEKU_BUNDLE.default;
window.dekekuFunction = DEKEKU_BUNDLE.dekekuFunction;
