/**
 * 客户类型
 */
export type CustomerType = 'institution' | 'channel';

/**
 * 客户类型选项
 */
export interface CustomerTypeOption {
  value: CustomerType;
  label: string;
}

/**
 * 客户信息
 */
export interface Customer {
  id: number;
  name: string;
  type: CustomerType;
}

/**
 * 偏好数据类型
 */
export type PreferenceDataType = 'bond' | 'stock';

/**
 * 偏好数据项
 */
export interface PreferenceItem {
  key: string;           // 字段key
  label: string;        // 显示标签
  bondValue: string;    // 债券配置值
  stockValue: string;  // 股票配置值
}

/**
 * 偏好数据分类
 */
export interface PreferenceCategory {
  category: string;    // 大类名称
  items: PreferenceItem[];
}

/**
 * API返回的偏好记录
 */
export interface PreferenceRecord {
  customerId: number;
  dataType: PreferenceDataType;  // 'bond' 或 'stock'
  content: Record<string, string>;  // 偏好内容，key-value形式
}

/**
 * 完整的客户偏好数据
 */
export interface PreferenceData {
  customerId: number;
  categories: PreferenceCategory[];
}

/**
 * 投资架构角色类型
 */
export type InvestmentRole = '分管领导' | '部门领导' | '主要投资经理' | '主要对接人';

/**
 * 投资架构数据项
 */
export interface InvestmentStructureItem {
  role: InvestmentRole;       // 角色
  background: string;         // 背景资料（毕业学校、曾任职）
  customerName: string;       // 客户姓名
  contact: string;            // 联系方式
}

/**
 * 投资架构数据
 */
export interface InvestmentStructureData {
  customerId: number;
  departmentName: string;      // 业务部门名称
  totalScale: string;          // 部门总管理规模(亿)
  items: InvestmentStructureItem[];
}

/**
 * 负债端画像数据
 */
export interface DebtProfileData {
  customerId: number;
  internalDepartment: string;    // 内部资金管理部门
  assetScale: string;             // 资产规模
  assessmentMethod: string;      // 对业务部门的资金考核方式
  assessmentAmount: string;      // 具体考核成本/收入金额
}