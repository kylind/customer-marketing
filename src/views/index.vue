<template>
  <div class="customer-marketing">
    <!-- 顶部筛选区 -->
    <div class="filter-bar">
      <div class="filter-group">
        <span class="filter-label">客户类型：</span>
        <el-select v-model="customerType" placeholder="请选择客户类型" @change="handleTypeChange">
          <el-option
            v-for="type in customerTypeList"
            :key="type.value"
            :label="type.label"
            :value="type.value"
          />
        </el-select>
      </div>
      <div class="filter-group">
        <span class="filter-label">客户：</span>
        <el-select
          v-model="customerId"
          placeholder="请选择客户"
          :disabled="!customerType"
          @change="handleCustomerChange"
        >
          <el-option
            v-for="customer in filteredCustomerList"
            :key="customer.id"
            :label="customer.name"
            :value="customer.id"
          />
        </el-select>
      </div>
    </div>

    <!-- 投资架构与负债端画像并排展示 -->
    <div class="side-by-side-container">
      <div class="side-by-side-item">
        <investment-structure :customer-id="customerId" />
      </div>
      <div class="side-by-side-item">
        <debt-profile :customer-id="customerId" />
      </div>
    </div>

    <!-- 需求偏好组件 -->
    <customer-preference :customer-id="customerId" />

    <!-- 产品管理组件 -->
    <product-management :customer-id="customerId" />
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';
import { Select, Option } from 'element-ui';
import InvestmentStructure from '@/components/InvestmentStructure.vue';
import DebtProfile from '@/components/DebtProfile.vue';
import CustomerPreference from '@/components/CustomerPreference.vue';
import ProductManagement from '@/components/ProductManagement.vue';
import customerService from '@/services/customerService';
import { Customer, CustomerType, CustomerTypeOption } from '@/types/customer';

@Component({
  name: 'customer-marketing',
  components: {
    elSelect: Select,
    elOption: Option,
    InvestmentStructure,
    DebtProfile,
    CustomerPreference,
    ProductManagement
  }
})
export default class CustomerMarketing extends Vue {
  // 客户类型列表
  customerTypeList: CustomerTypeOption[] = [];

  // 客户列表（全部）
  customerList: Customer[] = [];

  // 筛选后的客户列表
  filteredCustomerList: Customer[] = [];

  // 当前选中的客户类型
  customerType: CustomerType | null = null;

  // 当前选中的客户ID
  customerId: number | null = null;

  /**
   * 组件创建时加载数据
   */
  created(): void {
    this.loadData();
  }

  /**
   * 加载数据
   */
  loadData(): void {
    // 加载客户类型列表
    this.customerTypeList = customerService.getCustomerTypeList();
    // 加载客户列表
    this.customerList = customerService.getCustomerList();
    // 初始筛选（显示全部）
    this.filteredCustomerList = [...this.customerList];
  }

  /**
   * 客户类型变化时触发
   */
  handleTypeChange(type: CustomerType | null): void {
    this.customerId = null;
    if (type) {
      this.filteredCustomerList = this.customerList.filter(c => c.type === type);
    } else {
      this.filteredCustomerList = [...this.customerList];
    }
  }

  /**
   * 客户变化时触发
   */
  handleCustomerChange(customerId: number | null): void {
    // 客户变化后，CustomerPreference 组件会自动响应
  }
}
</script>

<style scoped>
.customer-marketing {
  padding: 20px;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  font-size: 12px;
  color: #333;
}

.filter-bar {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 20px;
  margin-bottom: 10px;
  padding: 15px 20px;
  background-color: #fafafa;
  border-radius: 4px;
}

.filter-group {
  display: flex;
  align-items: center;
}

.filter-label {
  white-space: nowrap;
  margin-right: 8px;
}

::v-deep .el-select {
  width: 200px;
  height:30px;
}

::v-deep .el-input__inner {
  font-size: 12px;
  height: 30px;
}

/* 并排展示容器 */
.side-by-side-container {
  display: flex;
  gap: 20px;
  margin-bottom: 10px;
}

.side-by-side-item {
  flex: 1;
  min-width: 0;
}
</style>