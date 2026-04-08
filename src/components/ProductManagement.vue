<template>
  <div class="product-management">
    <!-- 表格A：已合作产品 -->
    <div class="table-section">
      <div class="section-header">
        <div class="section-title">
          <span class="title-line"></span>
          <span class="title-text">我司已合作产品</span>
        </div>
        <div class="section-actions">
          <el-button
            v-if="!tableAEditing"
            size="mini"
            type="primary"
            @click="toggleTableAEdit(true)"
          >编辑</el-button>
          <el-button-group v-else size="mini">
            <el-button size="mini" @click="toggleTableAEdit(false)">取消</el-button>
            <el-button size="mini" type="primary" @click="saveTableA">保存</el-button>
          </el-button-group>
        </div>
      </div>
      <editable-table
        ref="tableA"
        :table-data="productAList"
        :columns="tableAColumns"
        :editing="tableAEditing"
        :selected-row-id="selectedProductAId"
        @add="handleAddProductA"
        @delete="handleDeleteProductA"
        @row-click="handleProductARowClick"
      />
    </div>

    <!-- 表格B：客户理财产品 -->
    <div class="table-section">
      <div class="section-header">
        <div class="section-title">
          <span class="title-line"></span>
          <span class="title-text">客户理财产品</span>
          <span v-if="selectedProductAId" class="selected-product-name">（当前：{{ selectedProductAName }}）</span>
        </div>
        <div class="section-actions">
          <el-button
            v-if="!tableBEditing"
            size="mini"
            type="primary"
            @click="toggleTableBEdit(true)"
          >编辑</el-button>
          <el-button-group v-else size="mini">
            <el-button size="mini" @click="toggleTableBEdit(false)">取消</el-button>
            <el-button size="mini" type="primary" @click="saveTableB">保存</el-button>
          </el-button-group>
        </div>
      </div>
      <editable-table
        ref="tableB"
        :table-data="productBList"
        :columns="tableBColumns"
        :editing="tableBEditing"
        :is-view-only="!selectedProductAId"
        :selected-row-id="selectedProductAId"
        @add="handleAddProductB"
        @delete="handleDeleteProductB"
      />
    </div>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Ref, Watch, Prop } from 'vue-property-decorator';
import { Button, ButtonGroup, Select, Option, Message } from 'element-ui';
import EditableTable from '@/components/EditableTable.vue';
import productService from '@/services/api';
import { ProductA, ProductB } from '@/types';

@Component({
  name: 'ProductManagement',
  components: {
    elButton: Button,
    elButtonGroup: ButtonGroup,
    elSelect: Select,
    elOption: Option,
    EditableTable
  }
})
export default class ProductManagement extends Vue {
  // Props
  @Prop({ default: null })
  customerId!: number | null;

  // 表格A数据
  productAList: ProductA[] = [];

  // 表格B数据
  productBList: ProductB[] = [];

  // 当前选中的产品A ID
  selectedProductAId: number | null = null;

  /**
   * 获取当前选中的产品A名称
   */
  get selectedProductAName(): string {
    const item = this.productAList.find(item => item.id === this.selectedProductAId);
    return item ? item.name : '';
  }

  // 表格A编辑状态
  tableAEditing = false;

  // 表格B编辑状态
  tableBEditing = false;

  // 表格A列配置
  tableAColumns = [
    { prop: 'name', label: '我司资管计划名称', width: '200', editor: 'input', placeholder: '请输入产品名称' },
    { prop: 'productRatio', label: '不同类型、期限理财产品的占比', width: '200', editor: 'input', placeholder: '如：固收类60%、权益类40%' },
    { prop: 'investmentCount', label: '投资该计划的理财产品数量', width: '180', editor: 'number', min: 0, max: 1000, step: 1 }
  ];

  // 表格B列配置
  tableBColumns = [
    { prop: 'productName', label: '理财产品', width: '150', editor: 'input', placeholder: '请输入理财产品名称' },
    { prop: 'department', label: '归属业务部门', width: '120', editor: 'input', placeholder: '请输入部门' },
    { prop: 'managerName', label: '对应理财投资经理姓名', width: '150', editor: 'input', placeholder: '请输入姓名' },
    { prop: 'productType', label: '产品类型及策略', width: '120', editor: 'input', placeholder: '请输入类型' },
    { prop: 'operationMode', label: '运作模式及期限', width: '150', editor: 'input', placeholder: '如：封闭型/12个月' },
    { prop: 'totalScale', label: '理财产品总规模(亿)', width: '140', editor: 'number', min: 0, max: 1000, step: 0.1 },
    { prop: 'benchmark', label: '业绩比较基准', width: '120', editor: 'input', placeholder: '如：4.5%' },
    { prop: 'riskLevel', label: '风险评级', width: '100', editor: 'input', placeholder: '如：R2' },
    { prop: 'allocationRatio', label: '配置我司比例(%)', width: '130', editor: 'number', min: 0, max: 100, step: 1, suffix: '%' }
  ];

  // 组件引用
  @Ref() readonly tableA!: EditableTable;
  @Ref() readonly tableB!: EditableTable;

  /**
   * 监听 customerId 变化重新加载数据
   */
  @Watch('customerId', { immediate: true })
  onCustomerIdChange(): void {
    if (this.customerId) {
      this.loadData();
    }
  }

  /**
   * 加载数据
   */
  loadData(): void {
    if (!this.customerId) return;
    // 根据客户ID加载产品A列表
    this.productAList = productService.getProductAListByCustomerId(this.customerId);
    // 默认选择第一个产品
    if (this.productAList.length > 0 && !this.selectedProductAId) {
      this.selectedProductAId = this.productAList[0].id;
    }
    // 加载产品B列表
    this.loadProductBList();
  }

  /**
   * 加载产品B列表
   */
  loadProductBList(): void {
    if (this.selectedProductAId && this.customerId) {
      this.productBList = productService.getProductBListByCustomerId(this.customerId, this.selectedProductAId);
    } else {
      this.productBList = [];
    }
  }

  /**
   * 切换表格A编辑状态
   */
  toggleTableAEdit(editing: boolean): void {
    this.tableAEditing = editing;
    if (!editing) {
      // 取消编辑时，恢复原始数据
      this.loadData();
    }
  }

  /**
   * 切换表格B编辑状态
   */
  toggleTableBEdit(editing: boolean): void {
    this.tableBEditing = editing;
    if (!editing) {
      // 取消编辑时，恢复原始数据
      this.loadProductBList();
    }
  }

  /**
   * 点击产品A行时联动
   */
  handleProductARowClick(row: ProductA): void {
    this.selectedProductAId = row.id;
    this.loadProductBList();
  }

  /**
   * 保存表格A数据
   */
  saveTableA(): void {
    // 遍历数据，保存到后端
    this.productAList.forEach(item => {
      if (item.id) {
        productService.updateProductA(item);
      } else {
        // 新增的数据没有ID，需要添加
        productService.addProductA(item);
      }
    });
    this.tableAEditing = false;
    Message.success('保存成功');
  }

  /**
   * 保存表格B数据
   */
  saveTableB(): void {
    // 遍历数据，保存到后端
    this.productBList.forEach(item => {
      if (item.id) {
        productService.updateProductB(item);
      } else {
        // 新增的数据没有ID，需要添加
        const newItem = { ...item, productAId: this.selectedProductAId || 1 };
        productService.addProductB(newItem);
      }
    });
    this.tableBEditing = false;
    // 刷新产品A的投资���量
    this.productAList = productService.getProductAList();
    Message.success('保存成功');
  }

  /**
   * 新增产品A
   */
  handleAddProductA(): void {
    const newItem: ProductA = {
      id: 0, // 0 表示新增
      name: '',
      productRatio: '',
      investmentCount: 0
    };
    this.productAList.push(newItem);
  }

  /**
   * 删除产品A
   */
  handleDeleteProductA(row: ProductA): void {
    // 如果是已存在的数据，调用后端删除
    if (row.id) {
      productService.deleteProductA(row.id);
    }
    // 从列表中移除
    const index = this.productAList.findIndex(item => item === row);
    if (index >= 0) {
      this.productAList.splice(index, 1);
    }
    // 如果删除的是当前选中的产品，需要重新选择
    if (this.selectedProductAId === row.id) {
      this.selectedProductAId = this.productAList.length > 0 ? this.productAList[0].id : null;
      this.loadProductBList();
    }
    Message.success('删除成功');
  }

  /**
   * 新增产品B
   */
  handleAddProductB(): void {
    if (!this.selectedProductAId) {
      Message.warning('请先选择一个产品');
      return;
    }
    const newItem: ProductB = {
      id: 0, // 0 表示新增
      productAId: this.selectedProductAId,
      productName: '',
      department: '',
      managerName: '',
      productType: '',
      operationMode: '',
      totalScale: 0,
      benchmark: '',
      riskLevel: '',
      allocationRatio: 0
    };
    this.productBList.push(newItem);
  }

  /**
   * 删除产品B
   */
  handleDeleteProductB(row: ProductB): void {
    // 如果是已存在的数据，调用后端删除
    if (row.id) {
      productService.deleteProductB(row.id);
    }
    // 从列表中移除
    const index = this.productBList.findIndex(item => item === row);
    if (index >= 0) {
      this.productBList.splice(index, 1);
    }
    // 刷新产品A的投资数量
    this.productAList = productService.getProductAList();
    Message.success('删除成功');
  }
}
</script>

<style scoped>
.product-management {
  padding: 20px;
  font-family: Avenir, Helvetica, Arial, sans-serif;
  font-size: 12px;
  color: #333;
}

.table-section {
  margin-bottom: 30px;
}

.section-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 5px;
}

.section-title {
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

.selected-product-name {
  font-size: 12px;
  font-weight: normal;
  color: #f1551b;
  margin-left: 8px;
}

.section-actions {
  display: flex;
  align-items: center;
}

::v-deep .el-button {
  height: 30px;
  width: fit-content;
}

::v-deep .el-table {
  font-size: 12px;
}

::v-deep .el-input__inner,
::v-deep .el-select__input,
::v-deep .el-input-number__inner {
  font-size: 12px;
}
</style>