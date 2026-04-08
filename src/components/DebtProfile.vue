<template>
  <div class="debt-profile-component">
    <!-- 标题区 -->
    <div class="component-header">
      <div class="component-title">
        <span class="title-line"></span>
        <span class="title-text">负债端画像</span>
      </div>
      <div class="component-actions">
        <el-button v-if="!editing" size="mini" type="primary" @click="toggleEdit(true)">编辑</el-button>
        <el-button-group v-else size="mini">
          <el-button size="mini" @click="toggleEdit(false)">取消</el-button>
          <el-button size="mini" type="primary" @click="saveData">保存</el-button>
        </el-button-group>
      </div>
    </div>

    <!-- 表格内容 -->
    <div class="table-container">
      <table class="debt-profile-table">
        <tbody>
          <!-- 内部资金管理部门 -->
          <tr>
            <td class="key-cell">内部资金管理部门</td>
            <td class="value-cell">
              <input
                v-if="editing"
                v-model="profileData.internalDepartment"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ profileData.internalDepartment || '-' }}</span>
            </td>
          </tr>
          <!-- 资产规模 -->
          <tr>
            <td class="key-cell">资产规模</td>
            <td class="value-cell">
              <input
                v-if="editing"
                v-model="profileData.assetScale"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ profileData.assetScale || '-' }}</span>
            </td>
          </tr>
          <!-- 对业务部门的资金考核方式 -->
          <tr>
            <td class="key-cell">对业务部门的资金考核方式</td>
            <td class="value-cell">
              <input
                v-if="editing"
                v-model="profileData.assessmentMethod"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ profileData.assessmentMethod || '-' }}</span>
            </td>
          </tr>
          <!-- 具体考核成本/收入金额 -->
          <tr>
            <td class="key-cell">具体考核成本/收入金额</td>
            <td class="value-cell">
              <input
                v-if="editing"
                v-model="profileData.assessmentAmount"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ profileData.assessmentAmount || '-' }}</span>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from 'vue-property-decorator';
import { Button, ButtonGroup, Message } from 'element-ui';
import { DebtProfileData } from '@/types/customer';
import customerService from '@/services/customerService';

@Component({
  name: 'debt-profile',
  components: {
    elButton: Button,
    elButtonGroup: ButtonGroup
  }
})
export default class DebtProfile extends Vue {
  // 客户ID
  @Prop({ type: Number, default: null })
  customerId!: number | null;

  // 编辑状态
  editing = false;

  // 负债端画像数据
  profileData: DebtProfileData = {
    customerId: 0,
    internalDepartment: '',
    assetScale: '',
    assessmentMethod: '',
    assessmentAmount: ''
  };

  // 原始数据备份（用于取消时恢复）
  originalData: DebtProfileData = {
    customerId: 0,
    internalDepartment: '',
    assetScale: '',
    assessmentMethod: '',
    assessmentAmount: ''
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
   * 加载负债端画像数据
   */
  loadData(): void {
    this.profileData = customerService.getDebtProfileData(this.customerId || 0);
    // 备份原始数据
    this.originalData = JSON.parse(JSON.stringify(this.profileData));
  }

  /**
   * 切换编辑状态
   */
  toggleEdit(editing: boolean): void {
    if (!editing) {
      // 取消编辑，恢复原始数据
      this.profileData = JSON.parse(JSON.stringify(this.originalData));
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
    this.profileData.customerId = this.customerId;
    customerService.saveDebtProfileData(this.profileData);
    // 更新原始数据备份
    this.originalData = JSON.parse(JSON.stringify(this.profileData));
    this.editing = false;
    Message.success('保存成功');
  }
}
</script>

<style scoped>
.debt-profile-component {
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

.debt-profile-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  color: #333;
}

.debt-profile-table td {
  padding: 8px 12px;
  border: 1px solid #ddd;
  vertical-align: middle;
}

.key-cell {
  width: 30%;
  background-color: #f9f9f9;
  font-weight: 500;
  text-align: left;
}

.value-cell {
  width: 70%;
  background-color: #fff;
}

.cell-input {
  width: 100%;
  padding: 0 8px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 12px;
  box-sizing: border-box;
  height: 28px;
  line-height: 28px;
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