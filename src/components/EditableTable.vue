<template>
  <div class="editable-table-container">
    <!-- 表格内容 -->
    <table class="custom-table">
      <thead>
        <tr>
          <th class="index-col">序号</th>
          <th
            v-for="col in columns"
            :key="col.prop"
            :style="{ width: col.width + 'px', textAlign: col.align || 'left' }"
          >
            {{ col.label }}
          </th>
          <th v-if="editing && !isViewOnly" class="action-col">
            操作 <span class="add-icon" @click="handleAdd" title="新增">+</span>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr
            v-for="(row, index) in tableData"
            :key="row._id || index"
            :class="{ 'row-selected': selectedRowId === row.id }"
            @click="handleRowClick(row)"
          >
          <td class="index-col">{{ index + 1 }}</td>
          <td
            v-for="col in columns"
            :key="col.prop"
            :style="{ textAlign: col.align || 'left' }"
          >
            <!-- 编辑模式：显示输入框 -->
            <div v-if="editing && !isViewOnly" class="cell-editor">
              <input
                v-if="col.editor === 'input'"
                v-model="row[col.prop]"
                class="cell-input"
                :placeholder="col.placeholder || ''"
              />
              <select
                v-else-if="col.editor === 'select'"
                v-model="row[col.prop]"
                class="cell-select"
                :placeholder="col.placeholder || ''"
              >
                <option
                  v-for="opt in col.options"
                  :key="opt.value"
                  :value="opt.value"
                >
                  {{ opt.label }}
                </option>
              </select>
              <input
                v-else-if="col.editor === 'number'"
                v-model.number="row[col.prop]"
                type="number"
                class="cell-input"
                :min="col.min || 0"
                :max="col.max || 100"
                :step="col.step || 1"
              />
              <span v-else class="cell-text">{{ formatValue(row[col.prop], col) }}</span>
            </div>
            <!-- 非编辑模式：显示文本 -->
            <span v-else class="cell-text">{{ formatValue(row[col.prop], col) }}</span>
          </td>
          <!-- 操作列 -->
          <td v-if="editing && !isViewOnly" class="action-col">
            <a class="delete-btn" @click="handleDelete(row)">删除</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script lang="ts">
import { Vue, Component, Prop, Emit } from 'vue-property-decorator';

@Component({
  name: 'editable-table'
})
export default class EditableTable extends Vue {
  // 表格数据
  @Prop({ type: Array, default: () => [] })
  tableData!: any[];

  // 列配置
  @Prop({ type: Array, default: () => [] })
  columns!: any[];

  // 是否编辑模式
  @Prop({ type: Boolean, default: false })
  editing!: boolean;

  // 是否只读模式（不可编辑���
  @Prop({ type: Boolean, default: false })
  isViewOnly!: boolean;

  // 当前选中的行ID（用于高亮显示）
  @Prop({ type: [Number, String], default: null })
  selectedRowId!: number | string | null;

  /**
   * 格式化显示值
   */
  formatValue(value: any, col: any): string {
    if (value === null || value === undefined) {
      return '';
    }
    // 如果有选项配置，显示选项标签
    if (col.options && col.options.length > 0) {
      const opt = col.options.find((o: any) => o.value === value);
      return opt ? opt.label : String(value);
    }
    // 如果是百分比类型
    if (col.suffix === '%') {
      return value + '%';
    }
    // 如果有后缀
    if (col.suffix) {
      return value + col.suffix;
    }
    // 如果有前缀
    if (col.prefix) {
      return col.prefix + value;
    }
    return String(value);
  }

  /**
   * 新增行
   */
  @Emit('add')
  handleAdd(): void {
    // 由父组件处理
  }

  /**
   * 点击行
   */
  @Emit('row-click')
  handleRowClick(row: any): void {
    // 由父组件处理
  }

  /**
   * 删除行
   */
  @Emit('delete')
  handleDelete(row: any): void {
    // 由父组件处理
  }
}
</script>

<style scoped>
.editable-table-container {
  width: 100%;
}

.custom-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;
  color: #333;
}

.custom-table th,
.custom-table td {
  padding: 0 5px;
  border: 1px solid #ddd;
  height: 30px;
  vertical-align: middle;
}

.custom-table th {
  background-color: #f5f5f5;
  font-weight: 500;
}

.custom-table tr:nth-child(even) {
  background-color: #fafafa;
}

.custom-table tr:hover {
  background-color: #f0f0f0;
}

.custom-table tr.row-selected {
  background-color: #e6f7ff !important;
}

.custom-table tr.row-selected:hover {
  background-color: #d0ebf7 !important;
}

.index-col {
  width: 60px;
  text-align: center;
}

.action-col {
  width: 120px;
  text-align: center;
}

.cell-editor {
  width: 100%;
}

.cell-input,
.cell-select {
  width: 100%;
  padding: 0 5px;
  border: 1px solid #dcdfe6;
  border-radius: 4px;
  font-size: 12px;
  box-sizing: border-box;
  height: 24px;
  line-height: 24px;
}

.cell-input:focus,
.cell-select:focus {
  outline: none;
  border-color: #409eff;
}

.cell-text {
  display: block;
}

.delete-btn {
  color: #f56c6c;
  cursor: pointer;
  text-decoration: none;
}

.delete-btn:hover {
  color: #f78989;
}

.add-icon {
  display: inline-block;
  width: 18px;
  height: 18px;
  line-height: 16px;
  text-align: center;
  background-color: #409eff;
  color: #fff;
  border-radius: 50%;
  font-size: 14px;
  font-weight: bold;
  cursor: pointer;
  margin-left: 6px;
}

.add-icon:hover {
  background-color: #66b1ff;
}

.table-actions {
  margin-top: 10px;
  text-align: right;
}

.add-btn {
  padding: 6px 16px;
  background-color: #409eff;
  color: #fff;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.add-btn:hover {
  background-color: #66b1ff;
}
</style>