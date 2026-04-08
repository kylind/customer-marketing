<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script lang="ts">
import { Vue, Component } from 'vue-property-decorator';

@Component({
  name: 'app'
})
export default class App extends Vue {}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* 全局表单元素默认高度 */
input,
select,
textarea {
  height: 30px;
  padding: 0 5px;
  font-size: 12px;
  box-sizing: border-box;
}

input,
select {
  line-height: 30px;
}

/* 当表单元素位于表格单元格内时，高度为24px */
td input,
td select,
th input,
th select,
td textarea,
th textarea {
  height: 24px;
  line-height: 24px;
}
</style>