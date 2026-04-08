import { Customer, CustomerType, CustomerTypeOption, PreferenceData, PreferenceCategory, PreferenceDataType, PreferenceRecord, InvestmentStructureData, InvestmentStructureItem, DebtProfileData } from '@/types/customer';

/**
 * 客户偏好模拟服务
 * 后端数据读取服务方法，在方法实现中直接返回Mock数据
 * 数据写入服务方法，以console.log记录日志即可
 */

// 客户类型选项
const customerTypeOptions: CustomerTypeOption[] = [
  { value: 'institution', label: '机构' },
  { value: 'channel', label: '渠道' }
];

// Mock客户列表
const mockCustomers: Customer[] = [
  { id: 1, name: '招商银行', type: 'institution' },
  { id: 2, name: '浦发银行', type: 'institution' },
  { id: 3, name: '中信证券', type: 'institution' },
  { id: 4, name: '华泰保险', type: 'channel' },
  { id: 5, name: '平安保险', type: 'channel' },
  { id: 6, name: '某某理财渠道', type: 'channel' }
];

// 偏好分类配置模板
const categoryTemplate: PreferenceCategory[] = [
  {
    category: '委外概况',
    items: [
      { key: 'outsourcing_overall', label: '委外整体情况/对标机构', bondValue: '', stockValue: '' },
      { key: 'return_target', label: '委外的收益目标 (%)', bondValue: '', stockValue: '' },
      { key: 'drawdown_tolerance', label: '回撤容忍度 (%)', bondValue: '', stockValue: '' },
      { key: 'risk_control', label: '风控要求', bondValue: '', stockValue: '' },
      { key: 'access_requirement', label: '委外合作的准入要求', bondValue: '', stockValue: '' }
    ]
  },
  {
    category: '最新需求',
    items: [
      { key: 'asset_direction_2026', label: '2026年资产配置方向', bondValue: '', stockValue: '' },
      { key: 'outsourcing_plan_2026', label: '2026年委外计划', bondValue: '', stockValue: '' }
    ]
  },
  {
    category: '投资偏好',
    items: [
      { key: 'kpi_constraint', label: '对投资经理的考核约束 (KPI)', bondValue: '', stockValue: '' },
      { key: 'preference', label: '偏好', bondValue: '', stockValue: '' },
      { key: 'pain_point', label: '最新痛点与需求', bondValue: '', stockValue: '' }
    ]
  },
  {
    category: '投资决策',
    items: [
      { key: 'decision_mechanism', label: '内部决策机制及链条', bondValue: '', stockValue: '' }
    ]
  }
];

// 创建空模板
const createEmptyTemplate = (): PreferenceData => ({
  customerId: 0,
  categories: categoryTemplate.map(cat => ({
    category: cat.category,
    items: cat.items.map(item => ({ ...item }))
  }))
});

// 模拟API返回的偏好记录
const mockApiRecords: Record<number, PreferenceRecord[]> = {
  1: [
    {
      customerId: 1,
      dataType: 'bond',
      content: {
        outsourcing_overall: '全市场前1/3分位',
        return_target: '4%-5%',
        drawdown_tolerance: '2%',
        risk_control: '严格止损线',
        access_requirement: '管理规模50亿以上',
        asset_direction_2026: '增加固收配置',
        outsourcing_plan_2026: '新增10亿委外',
        kpi_constraint: '年化收益4%+',
        preference: '高信用等级',
        pain_point: '收益波动较大'
      }
    },
    {
      customerId: 1,
      dataType: 'stock',
      content: {
        outsourcing_overall: '对标沪深300',
        return_target: '8%-10%',
        drawdown_tolerance: '15%',
        risk_control: '单一股票持仓不超过5%',
        access_requirement: '3年以上公开业绩',
        asset_direction_2026: '增配权益',
        outsourcing_plan_2026: '5亿权益委外',
        kpi_constraint: '相对基准超额10%',
        preference: '大盘价值',
        pain_point: '回撤控制'
      }
    }
  ]
};

// 客户偏好服务对象
const customerService = {
  /**
   * 获取客户类型选项列表
   */
  getCustomerTypeList(): CustomerTypeOption[] {
    return customerTypeOptions;
  },

  /**
   * 根据类型获取客户列表
   */
  getCustomerList(type?: CustomerType): Customer[] {
    if (type) {
      return mockCustomers.filter(item => item.type === type);
    }
    return mockCustomers;
  },

  /**
   * 获取客户偏好数据（从API获取bond和stock两条记录，填入模板）
   */
  getPreferenceData(customerId: number): PreferenceData {
    // 创建空模板
    const template = createEmptyTemplate();

    if (!customerId) {
      // 无customerId时返回空模板
      return template;
    }

    // 模拟API调用，获取偏好记录
    const apiRecords = mockApiRecords[customerId] || [];

    // 将API数据填入模板对应位置
    template.customerId = customerId;
    apiRecords.forEach(record => {
      const dataType = record.dataType as PreferenceDataType;
      template.categories.forEach(cat => {
        cat.items.forEach(item => {
          if (record.content[item.key] !== undefined) {
            if (dataType === 'bond') {
              item.bondValue = record.content[item.key];
            } else if (dataType === 'stock') {
              item.stockValue = record.content[item.key];
            }
          }
        });
      });
    });

    return template;
  },

  /**
   * 保存客户偏好数据
   */
  savePreferenceData(data: PreferenceData): boolean {
    console.log('[客户偏好服务] 保存客户偏好数据:', data);
    return true;
  },

  /**
   * 获取投资架构数据
   */
  getInvestmentStructureData(customerId: number): InvestmentStructureData {
    // 默认模板数据
    const defaultData: InvestmentStructureData = {
      customerId: 0,
      departmentName: '',
      totalScale: '',
      items: [
        { role: '分管领导', background: '', customerName: '', contact: '' },
        { role: '部门领导', background: '', customerName: '', contact: '' },
        { role: '主要投资经理', background: '', customerName: '', contact: '' },
        { role: '主要对接人', background: '', customerName: '', contact: '' }
      ]
    };

    if (!customerId) {
      return defaultData;
    }

    // 模拟API返回的投资架构数据
    const mockStructureData: Record<number, InvestmentStructureData> = {
      1: {
        customerId: 1,
        departmentName: '招商银行金融市场部',
        totalScale: '500',
        items: [
          { role: '分管领导', background: '清华大学', customerName: '张伟', contact: '13800138001' },
          { role: '部门领导', background: '北京大学', customerName: '李娜', contact: '13800138002' },
          { role: '主要投资经理', background: '复旦大学', customerName: '王强', contact: '13800138003' },
          { role: '主要对接人', background: '上海交通大学', customerName: '赵敏', contact: '13800138004' }
        ]
      },
      2: {
        customerId: 2,
        departmentName: '浦发银行资产托管部',
        totalScale: '300',
        items: [
          { role: '分管领导', background: '浙江大学', customerName: '刘洋', contact: '13900139001' },
          { role: '部门领导', background: '南京大学', customerName: '陈静', contact: '13900139002' },
          { role: '主要投资经理', background: '中国人民大学', customerName: '周磊', contact: '13900139003' },
          { role: '主要对接人', background: '中山大学', customerName: '吴霞', contact: '13900139004' }
        ]
      }
    };

    return mockStructureData[customerId] || defaultData;
  },

  /**
   * 保存投资架构数据
   */
  saveInvestmentStructureData(data: InvestmentStructureData): boolean {
    console.log('[客户偏好服务] 保存投资架构数据:', data);
    return true;
  },

  /**
   * 获取负债端画像数据
   */
  getDebtProfileData(customerId: number): DebtProfileData {
    const defaultData: DebtProfileData = {
      customerId: 0,
      internalDepartment: '',
      assetScale: '',
      assessmentMethod: '',
      assessmentAmount: ''
    };

    if (!customerId) {
      return defaultData;
    }

    // 模拟API返回的负债端画像数据
    const mockDebtProfileData: Record<number, DebtProfileData> = {
      1: {
        customerId: 1,
        internalDepartment: '资金管理部',
        assetScale: '500亿',
        assessmentMethod: 'FTP成本收益',
        assessmentAmount: '2亿元'
      },
      2: {
        customerId: 2,
        internalDepartment: '资产负债部',
        assetScale: '300亿',
        assessmentMethod: 'FTP利润',
        assessmentAmount: '1.5亿元'
      }
    };

    return mockDebtProfileData[customerId] || defaultData;
  },

  /**
   * 保存负债端画像数据
   */
  saveDebtProfileData(data: DebtProfileData): boolean {
    console.log('[客户偏好服务] 保存负债端画像数据:', data);
    return true;
  }
};

export default customerService;