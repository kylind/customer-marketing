/**
 * 表格A：我司已合作产品
 */
export interface ProductA {
  id: number;
  name: string;                    // 我司资管计划名称
  productRatio: string;             // 不同类型、期限理财产品的占比
  investmentCount: number;         // 投资该计划的理财产品数量（自动取数）
}

/**
 * 表格B：客户理财产品
 */
export interface ProductB {
  id: number;
  productAId: number;              // 关联的产品A ID
  productName: string;             // 理财产品
  department: string;             // 归属业务部门
  managerName: string;           // 对应理财投资经理姓名
  productType: string;             // 产品类型及策略
  operationMode: string;           // 运作模式及期限
  totalScale: number;              // 理财产品总规模 (亿)
  benchmark: string;             // 业绩比较基准
  riskLevel: string;              // 风险评级
  allocationRatio: number;        // 配置我司比例 (%)
}