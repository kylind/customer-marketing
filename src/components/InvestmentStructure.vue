<template>
  <div class="investment-structure-component">
    <!-- 标题区 -->
    <div class="component-header">
      <div class="component-title">
        <span class="title-line"></span>
        <span class="title-text">投资架构</span>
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
      <table class="structure-table">
        <thead>
          <!-- 第一行表头：业务部门名称 | 部门总管理规模 (亿) -->
          <tr>
            <th class="header-main">业务部门名称</th>
            <th class="header-sub">
              <input
                v-if="editing"
                v-model="structureData.departmentName"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ structureData.departmentName || '-' }}</span>
            </th>
            <th class="header-main">部门总管理规模 (亿)</th>
            <th class="header-sub">
              <input
                v-if="editing"
                v-model="structureData.totalScale"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ structureData.totalScale || '-' }}</span>
            </th>
          </tr>
          <!-- 第二行表头：空(占位) | 背景资料 | 客户姓名 | 联系方式 -->
          <tr>
            <th class="header-empty"></th>
            <th class="header-sub">背景资料 (毕业学校、曾任职)</th>
            <th class="header-sub">客户姓名</th>
            <th class="header-sub">联系方式</th>
          </tr>
        </thead>
        <tbody>
          <!-- 数据行 -->
          <tr v-for="item in structureData.items" :key="item.role">
            <!-- 角色行标题：设为粗体或浅灰背景 -->
            <td class="role-cell">{{ item.role }}</td>
            <!-- 背景资料 -->
            <td class="value-cell">
              <input v-if="editing" v-model="item.background" class="cell-input" placeholder="请输入" />
              <span v-else class="cell-text">{{ item.background || '-' }}</span>
            </td>
            <!-- 客户姓名 -->
            <td class="value-cell">
              <input
                v-if="editing"
                v-model="item.customerName"
                class="cell-input"
                placeholder="请输入"
              />
              <span v-else class="cell-text">{{ item.customerName || '-' }}</span>
            </td>
            <!-- 联系方式 -->
            <td class="value-cell">
              <input v-if="editing" v-model="item.contact" class="cell-input" placeholder="请输入" />
              <span v-else class="cell-text">{{ item.contact || '-' }}</span>
            </td>
          </tr>
          
        </tbody>
      </table>
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Watch } from "vue-property-decorator";
import { Button, ButtonGroup, Message } from "element-ui";
import {
  InvestmentStructureData,
  InvestmentStructureItem
} from "@/types/customer";
import customerService from "@/services/customerService";

@Component({
  name: "investment-structure",
  components: {
    elButton: Button,
    elButtonGroup: ButtonGroup
  }
})
export default class InvestmentStructure extends Vue {
  // 客户ID
  @Prop({ type: Number, default: null })
  customerId!: number | null;

  // 编辑状态
  editing = false;

  // 投资架构数据
  structureData: InvestmentStructureData = {
    customerId: 0,
    departmentName: "",
    totalScale: "",
    items: []
  };

  // 原始数据备份（用于取消时恢复）
  originalData: InvestmentStructureData = {
    customerId: 0,
    departmentName: "",
    totalScale: "",
    items: []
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
  @Watch("customerId", { immediate: false })
  onCustomerIdChange(): void {
    this.loadData();
  }

  /**
   * 加载投资架构数据
   */
  loadData(): void {
    this.structureData = customerService.getInvestmentStructureData(
      this.customerId || 0
    );
    // 备份原始数据
    this.originalData = JSON.parse(JSON.stringify(this.structureData));
  }

  /**
   * 切换编辑状态
   */
  toggleEdit(editing: boolean): void {
    if (!editing) {
      // 取消编辑，恢复原始数据
      this.structureData = JSON.parse(JSON.stringify(this.originalData));
    }
    this.editing = editing;
  }

  /**
   * 保存数据
   */
  saveData(): void {
    // 保存时必须有customerId
    if (!this.customerId) {
      Message.warning("请先选择客户");
      return;
    }
    this.structureData.customerId = this.customerId;
    customerService.saveInvestmentStructureData(this.structureData);
    // 更新原始数据备份
    this.originalData = JSON.parse(JSON.stringify(this.structureData));
    this.editing = false;
    Message.success("保存成功");
  }
}
</script>

<style scoped>
.investment-structure-component {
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

.structure-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  color: #333;
  table-layout: fixed;
}

.structure-table th,
.structure-table td {
  padding: 0 5px;
  border: 1px solid #ddd;
  text-align: center;
  vertical-align: middle;
  height: 30px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.structure-table thead {
  background-color: #f5f5f5;
}

.structure-table thead th {
  font-weight: 500;
}

.header-main {
  width: 20%;
}

.header-empty {
  width: 5%;
}

.header-sub {
  width: 25%;
  font-weight: normal;
}

/* 特殊行样式 */
.special-row td {
  background-color: #fafafa;
}

/* 部门名称单元格 */
.department-cell {
  font-weight: 500;
  text-align: left;
  padding-left: 10px;
}

/* 空单元格 */
.empty-cell {
  background-color: #f5f5f5;
}

/* 规模单元格 */
.scale-cell {
  text-align: left;
  padding-left: 10px;
}

/* 角色行标题 */
.role-cell {
  font-weight: 500;
  background-color: #fafafa;
  width: 20%;
  text-align: center;
}

.value-cell {
  min-width: 150px;
  text-align: left;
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
  padding-left: 5px;
}

::v-deep .el-button {
  height: 30px;
  width: fit-content;
}
</style>