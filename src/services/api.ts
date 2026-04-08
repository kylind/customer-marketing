import { ProductA, ProductB } from '@/types';

/**
 * 产品管理模拟服务
 * 后端数据读取服务方法，在方法实现中直接返回Mock数据
 * 数据写入服务方法，以console.log记录日志即可
 */

// 根据客户ID获取产品A列表（模拟：不同客户关联不同产品）
const getProductAListByCustomerId = (customerId: number): ProductA[] => {
  // 模拟：不同客户关联不同资管计划
  const customerProducts: Record<number, ProductA[]> = {
    1: [
      { id: 1, name: '资管计划A001', productRatio: '固收类60%、权益类40%', investmentCount: 2 },
      { id: 2, name: '资管计划A002', productRatio: '混合类100%', investmentCount: 1 }
    ],
    2: [
      { id: 3, name: '资管计划B001', productRatio: '固收类80%', investmentCount: 1 }
    ]
  };
  return customerProducts[customerId] || [];
};

// 根据客户ID和产品A ID获取产品B列表
const getProductBListByCustomerId = (customerId: number, productAId?: number): ProductB[] => {
  const customerProductsB: Record<number, ProductB[]> = {
    1: [
      { id: 1, productAId: 1, productName: '理财产品001', department: '市场部', managerName: '张三', productType: '固收类', operationMode: '封闭型/12个月', totalScale: 10.5, benchmark: '4.5%', riskLevel: 'R2', allocationRatio: 30 },
      { id: 2, productAId: 1, productName: '理财产品002', department: '投行部', managerName: '李四', productType: '权益类', operationMode: '开放型/6个月', totalScale: 5.2, benchmark: '6.0%', riskLevel: 'R3', allocationRatio: 25 },
      { id: 3, productAId: 2, productName: '理财产品003', department: '私行部', managerName: '王五', productType: '混合类', operationMode: '封闭型/24个月', totalScale: 8.0, benchmark: '5.0%', riskLevel: 'R3', allocationRatio: 40 }
    ],
    2: [
      { id: 4, productAId: 3, productName: '理财产品004', department: '私行部', managerName: '赵六', productType: '固收类', operationMode: '封闭型/18个月', totalScale: 15.0, benchmark: '4.2%', riskLevel: 'R2', allocationRatio: 50 }
    ]
  };
  const list = customerProductsB[customerId] || [];
  if (productAId) {
    return list.filter(item => item.productAId === productAId);
  }
  return list;
};

// 表格A初始数据：已合作产品列表
const mockProductAList: ProductA[] = [
  { id: 1, name: '资管计划A001', productRatio: '', investmentCount: 0 },
  { id: 2, name: '资管计划A002', productRatio: '', investmentCount: 0 }
];

// 表格B初始数据：客户理财产品列表
const mockProductBList: ProductB[] = [
  { id: 1, productAId: 1, productName: '理财产品001', department: '市场部', managerName: '张三', productType: '固收类', operationMode: '封闭型/12个月', totalScale: 10.5, benchmark: '4.5%', riskLevel: 'R2', allocationRatio: 30 },
  { id: 2, productAId: 1, productName: '理财产品002', department: '投行部', managerName: '李四', productType: '权益类', operationMode: '开放型/6个月', totalScale: 5.2, benchmark: '6.0%', riskLevel: 'R3', allocationRatio: 25 },
  { id: 3, productAId: 2, productName: '理财产品003', department: '私行部', managerName: '王五', productType: '混合类', operationMode: '封闭型/24个月', totalScale: 8.0, benchmark: '5.0%', riskLevel: 'R3', allocationRatio: 40 }
];

// 产品列表服务对象
const productService = {
  /**
   * 根据客户ID获取已合作产品列表
   */
  getProductAListByCustomerId(customerId: number): ProductA[] {
    return getProductAListByCustomerId(customerId);
  },

  /**
   * 根据客户ID和产品A ID获取客户理财产品列表
   */
  getProductBListByCustomerId(customerId: number, productAId?: number): ProductB[] {
    return getProductBListByCustomerId(customerId, productAId);
  },

  /**
   * 获取已合作产品列表
   */
  getProductAList(): ProductA[] {
    // 计算每个产品关联的理财产品数量
    const list = mockProductAList.map(item => {
      const count = mockProductBList.filter(b => b.productAId === item.id).length;
      return { ...item, investmentCount: count };
    });
    return list;
  },

  /**
   * 获取客户理财产品列表（根据产品A的ID筛选）
   */
  getProductBList(productAId?: number): ProductB[] {
    if (productAId) {
      return mockProductBList.filter(item => item.productAId === productAId);
    }
    return mockProductBList;
  },

  /**
   * 新增产品A（已合作产品）
   */
  addProductA(item: Partial<ProductA>): ProductA {
    const newId = mockProductAList.length + 1;
    const newItem: ProductA = {
      id: newId,
      name: item.name || '',
      productRatio: item.productRatio || '',
      investmentCount: 0
    };
    mockProductAList.push(newItem);
    console.log('[产品服务] 新增已合作产品:', newItem);
    return newItem;
  },

  /**
   * 更新产品A
   */
  updateProductA(item: ProductA): boolean {
    const index = mockProductAList.findIndex(a => a.id === item.id);
    if (index >= 0) {
      mockProductAList[index] = item;
      console.log('[产品服务] 更新已合作产品:', item);
      return true;
    }
    return false;
  },

  /**
   * 删除产品A
   */
  deleteProductA(id: number): boolean {
    const index = mockProductAList.findIndex(a => a.id === id);
    if (index >= 0) {
      mockProductAList.splice(index, 1);
      // 同时删除关联的产品B
      const bIndexes = mockProductBList.map((b, i) => b.productAId === id ? i : -1).filter(i => i >= 0).reverse();
      bIndexes.forEach(i => mockProductBList.splice(i, 1));
      console.log('[产品服务] 删除已合作产品ID:', id);
      return true;
    }
    return false;
  },

  /**
   * 新增客户理财产品
   */
  addProductB(item: Partial<ProductB>): ProductB {
    const newId = mockProductBList.length + 1;
    const newItem: ProductB = {
      id: newId,
      productAId: item.productAId || 1,
      productName: item.productName || '',
      department: item.department || '',
      managerName: item.managerName || '',
      productType: item.productType || '',
      operationMode: item.operationMode || '',
      totalScale: item.totalScale || 0,
      benchmark: item.benchmark || '',
      riskLevel: item.riskLevel || '',
      allocationRatio: item.allocationRatio || 0
    };
    mockProductBList.push(newItem);
    console.log('[产品服务] 新增客户理财产品:', newItem);
    return newItem;
  },

  /**
   * 更新客户理财产品
   */
  updateProductB(item: ProductB): boolean {
    const index = mockProductBList.findIndex(b => b.id === item.id);
    if (index >= 0) {
      mockProductBList[index] = item;
      console.log('[产品服务] 更新客户理财产品:', item);
      return true;
    }
    return false;
  },

  /**
   * 删除客户理财产品
   */
  deleteProductB(id: number): boolean {
    const index = mockProductBList.findIndex(b => b.id === id);
    if (index >= 0) {
      mockProductBList.splice(index, 1);
      console.log('[产品服务] 删除客户理财产品ID:', id);
      return true;
    }
    return false;
  }
};

export default productService;