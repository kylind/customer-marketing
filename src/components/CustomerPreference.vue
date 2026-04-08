<template>
  <div class="preference-component">
    <!-- 标题区 -->
    <div class="component-header">
      <div class="component-title">
        <span class="title-line"></span>
        <span class="title-text">需求偏好</span>
      </div>
      <div class="component-actions">
        <el-button
          v-if="!editing"
          size="mini"
          type="primary"
          @click="toggleEdit(true)"
        >编辑</el-button>
        <el-button-group v-else size="mini">
          <el-button size="mini" @click="toggleEdit(false)">取消</el-button>
          <el-button size="mini" type="primary" @click="saveData">保存</el-button>
        </el-button-group>
      </div>
    </div>

    <!-- 表格内容 -->
    <div class="table-container">
      <table class="preference-table">
        <thead>
          <!-- 第一行表头：资产配置类型 -->
          <tr>
            <th class="category-header" rowspan="2">大类</th>
            <th class="detail-header" rowspan="2">细项</th>
            <th class="asset-type-header" colspan="2">资产配置类型</th>
          </tr>
          <!-- 第二行表头：债券/股票 -->
          <tr>
            <th class="asset-sub-header">债券(可选)</th>
            <th class="asset-sub-header">股票(可选)</th>
          </tr>
        </thead>
        <tbody>
          <template v-for="(category, catIndex) in preferenceData.categories">
            <tr
              v-for="(item, itemIndex) in category.items"
              :key="`${category.category}-${item.key}`"
            >
              <!-- 大类列：只在第一行显示 -->
              <td
                v-if="itemIndex === 0"
                class="category-cell"
                :rowspan="category.items.length"
              >
                {{ category.category }}
              </td>
              <!-- 细项列 -->
              <td class="detail-cell">{{ item.label }}</td>
              <!-- 债券输入框 -->
              <td class="value-cell">
                <input
                  v-if="editing"
                  v-model="item.bondValue"
                  class="cell-input"
                  placeholder="请输入"
                />
                <span v-else class="cell-text">{{ item.bondValue || '-' }}</span>
              </td>
              <!-- 股票输入框 -->
              <td class="value-cell">
                <input
                  v-if="editing"
                  v-model="item.stockValue"
                  class="cell-input"
                  placeholder="请输入"
                />
                <span v-else class="cell-text">{{ item.stockValue || '-' }}</span>
              </td>
            </tr>
          </template>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from 'vue-property-decorator';
import { Button, ButtonGroup, Message } from 'element-ui';
import { PreferenceData } from '@/types/customer';
import customerService from '@/services/customerService';

@Component({
  name: 'customer-preference',
  components: {
    elButton: Button,
    elButtonGroup: ButtonGroup
  }
})
export default class CustomerPreference extends Vue {
  // 客户ID
  @Prop({ type: Number, default: null })
  customerId!: number | null;

  // 编辑状态
  editing = false;

  // 偏好数据（模板始终存在）
  preferenceData: PreferenceData = {
    customerId: 0,
    categories: []
  };

  // 原始数据备份（用于取消时恢复）
  originalData: PreferenceData = {
    customerId: 0,
    categories: []
  };

  /**
   * 组件初始化时加载数据
   */
  mounted(): void {
    this.loadData();
  }

  /**
   * 监听 customerId 变化，重新加载数据
   */
  @Watch('customerId', { immediate: false })
  onCustomerIdChange(): void {
    this.loadData();
  }

  /**
   * 加载偏好数据（根据customerId请求API，返回bond和stock偏好填入模板）
   */
  loadData(): void {
    // 始终加载数据，模板始终展示
    this.preferenceData = customerService.getPreferenceData(this.customerId || 0);
    // 备份原始数据
    this.originalData = JSON.parse(JSON.stringify(this.preferenceData));
  }

  /**
   * 切换编辑状态
   */
  toggleEdit(editing: boolean): void {
    if (!editing) {
      // 取消编辑，恢复原始数据
      this.preferenceData = JSON.parse(JSON.stringify(this.originalData));
    }
    this.editing = editing;
  }

  /**
   * 保存数据
   */
  saveData(): void {
    // 保存时必须有customerId
    if (!this.customerId) {
      Message.warning('请先选择客户');
      return;
    }
    this.preferenceData.customerId = this.customerId;
    customerService.savePreferenceData(this.preferenceData);
    // 更新原始数据备份
    this.originalData = JSON.parse(JSON.stringify(this.preferenceData));
    this.editing = false;
    Message.success('保存成功');
  }
}
</script>

<style scoped>
.preference-component {
  padding: 20px;
}

.component-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.component-title {
  display: flex;
  align-items: center;
}

.title-line {
  display: inline-block;
  width: 4px;
  height: 20px;
  background-color: #f1551b;
  margin-right: 10px;
}

.title-text {
  font-size: 14px;
  font-weight: bold;
  color: #333;
}

.component-actions {
  display: flex;
  align-items: center;
}

.table-container {
  overflow-x: auto;
}

.preference-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  color: #333;
}

.preference-table th,
.preference-table td {
  padding: 0 5px;
  border: 1px solid #ddd;
  text-align: left;
  vertical-align: middle;
  height: 30px;
}

.preference-table thead {
  background-color: #f5f5f5;
}

.preference-table thead th {
  font-weight: 500;
  text-align: center;
}

.category-header,
.detail-header {
  width: 180px;
}

.asset-type-header {
  width: 50%;
}

.asset-sub-header {
  width: 25%;
  font-weight: normal;
}

.category-cell {
  font-weight: 500;
  text-align: center;
  vertical-align: middle;
  background-color: #fafafa;
}

.detail-cell {
  width: 200px;
}

.value-cell {
  min-width: 150px;
}

.cell-input {
  width: 100%;
  padding: 0 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 12px;
  box-sizing: border-box;
  height: 24px;
  line-height: 24px;
}

.cell-input:focus {
  outline: none;
  border-color: #409eff;
}

.cell-text {
  display: block;
}

::v-deep .el-button {
  height: 30px;
  width: fit-content;
}
</style>