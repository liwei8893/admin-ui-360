<script setup lang="tsx">
import type { UserInfoType } from '@/types/users.ts'
import type { BasicColumn, BasicCrud } from '@cps/ma-crud/types'
import { useApi } from '@/api'
 
defineOptions({ name: 'LearnRecord' })
const { userInfo } = defineProps<{ userInfo: UserInfoType }>()
const { crmShopOrder } = useApi.crm
 
 
   const columns =reactive([
    {
      title: '姓名',
      dataIndex: 'name',
      
      width: 110,
    },
    {
      title: '电话',
      dataIndex: 'name',
     
      width: 120,
    },
    {
      title: '辅导老师',
      dataIndex: 'name',
      
      width: 120,
    },
    {
      title: '平台',
      dataIndex: 'name',
      
      width: 120,
    },
    {
      title: '销售代表',
      dataIndex: 'name',
      
      width: 120,
    },
    {
      title: '年级',
      dataIndex: 'name',
      
      width: 100,
    },
     {
      title: '开课备注',
      dataIndex: 'name',
      
      width: 140,
    },
    {
      title: '2月27日（开营典礼）',
      children: [
        {
        title: '进教室时间',
        dataIndex: 'birthday',
         width: 130,
      },
      {
        title: '离开教室时间',
        dataIndex: 'birthday',
         width: 130,
      },
      {
        title: '直播时长',
        dataIndex: 'birthday',
        width: 100,
      },
     {
        title: '回放时长',
        dataIndex: 'birthday',
         width: 100,
      },
       {
        title: '互动次数',
        dataIndex: 'birthday',
         width: 100,
      },
      ]
    }, 
     {
      title: '3月3日（第一节课）',
      children: [
        {
        title: '进教室时间',
        dataIndex: 'birthday',
         width: 130,
      },
      {
        title: '离开教室时间',
        dataIndex: 'birthday',
         width: 130,
      },
      {
        title: '直播时长',
        dataIndex: 'birthday',
         width: 100,
      },
     {
        title: '回放时长',
        dataIndex: 'birthday',
         width: 100,
      },
       {
        title: '互动次数',
        dataIndex: 'birthday',
         width: 100,
      },
      ]
    }, 
    ]);
    const data = reactive([{
      key: '1',
      name: 'Jane Doe',
      salary: 23000,
      birthday: '1994-04-21',
      city: 'London',
      road: 'Park',
      no: '34',
      phone: '12345678',
      email: 'jane.doe@example.com'
    }, {
      key: '2',
      name: 'Alisa Ross',
      salary: 25000,
      birthday: '1994-05-21',
      city: 'London',
      road: 'Park',
      no: '37',
      phone: '12345678',
      email: 'alisa.ross@example.com'
    }, {
      key: '3',
      name: 'Kevin Sandra',
      salary: 22000,
      birthday: '1992-02-11',
      city: 'Paris',
      road: 'Arco',
      no: '67',
      phone: '12345678',
      email: 'kevin.sandra@example.com'
    }, {
      key: '4',
      name: 'Ed Hellen',
      salary: 17000,
      birthday: '1991-06-21',
      city: 'London',
      road: 'Park',
      no: '317',
      phone: '12345678',
      email: 'ed.hellen@example.com'
    }, {
      key: '5',
      name: 'William Smith',
      salary: 27000,
      birthday: '1996-08-21',
      city: 'Paris',
      road: 'Park',
      no: '114',
      phone: '12345678',
      email: 'william.smith@example.com'
    }]);

 
 
</script>

<template>
  <div class="ma-content-block justify-between p-4">
    <!-- 表格-->
    <div class="table-line">
      <a-table
        :columns="columns"
        :data="data"
        :bordered="{ wrapper: true, cell: true }"
        :scroll="{x:1000}"
         
      />
    </div>
  </div>
</template>
<style scoped>
.table-line {
  padding-bottom: 50px;
  border-bottom: 8px solid #f8f8f8;
}
</style>