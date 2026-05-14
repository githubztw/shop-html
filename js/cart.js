// shop-html 购物车管理模块
// 购物车数据统一通过 Cart 对象操作，禁止直接读写 localStorage

const CART_KEY = 'shop_cart';

const Cart = {
  // 读取全部购物车数据
  _read() {
    try {
      const raw = localStorage.getItem(CART_KEY);
      return raw ? JSON.parse(raw) : { items: [] };
    } catch (e) {
      return { items: [] };
    }
  },

  // 写入购物车数据
  _write(data) {
    localStorage.setItem(CART_KEY, JSON.stringify(data));
    this._notify();
  },

  // 触发自定义事件通知同页面其他组件
  _notify() {
    window.dispatchEvent(new CustomEvent('cart-updated'));
  },

  // 获取所有购物车项
  getItems() {
    return this._read().items;
  },

  // 获取购物车商品总数
  count() {
    return this._read().items.reduce((sum, item) => sum + item.quantity, 0);
  },

  // 获取购物车总价（分）
  total() {
    return this._read().items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  },

  // 生成规格唯一标识
  _itemKey(productId, spec) {
    const specStr = spec
      ? Object.entries(spec)
          .sort(([a], [b]) => a.localeCompare(b))
          .map(([k, v]) => `${k}:${v}`)
          .join('|')
      : '';
    return `${productId}_${specStr}`;
  },

  // 添加商品到购物车
  add(product, spec = {}, quantity = 1) {
    const data = this._read();
    const key = this._itemKey(product.id, spec);
    const existing = data.items.find(
      (item) => this._itemKey(item.productId, item.spec) === key
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      data.items.push({
        productId: product.id,
        name: product.name,
        image: product.images ? product.images[0] : '',
        price: product.price,
        spec,
        quantity
      });
    }

    this._write(data);
  },

  // 更新商品数量
  update(productId, spec, quantity) {
    const data = this._read();
    const key = this._itemKey(productId, spec);
    const item = data.items.find(
      (item) => this._itemKey(item.productId, item.spec) === key
    );
    if (item) {
      item.quantity = Math.max(1, quantity);
      this._write(data);
    }
  },

  // 移除购物车项
  remove(productId, spec) {
    const data = this._read();
    const key = this._itemKey(productId, spec);
    data.items = data.items.filter(
      (item) => this._itemKey(item.productId, item.spec) !== key
    );
    this._write(data);
  },

  // 移除多个购物车项
  removeMany(keys) {
    // keys: [{productId, spec}, ...]
    const data = this._read();
    const keySet = new Set(keys.map((k) => this._itemKey(k.productId, k.spec)));
    data.items = data.items.filter(
      (item) => !keySet.has(this._itemKey(item.productId, item.spec))
    );
    this._write(data);
  },

  // 清空购物车
  clear() {
    this._write({ items: [] });
  }
};
