<script setup lang="tsx">
import type { BasicColumn, BasicCrud } from "@cps/ma-crud/types";
import { useApi } from "@/api";
import { useDictStore } from "@/store";
import { dateUtil, formatToDateTime } from "@/utils";

defineOptions({ name: "transform:index" });

const crudRef = ref();

const currentDate = ref(new Date("2025-05-01"));
const objData = ref({}); //数据
const planArr = ref([]); //跟进计划数据
const dictStore = useDictStore();
</script>

<template>
  <div class="index">
    <div class="index-column-main">
      <div id="main-area" class="index-column-main-bottom">
        <div class="index-column-main-left">
          <div class="index-main-left-item">
            <div style="position: relative">
              <div>
                <div class="left-board">
                  <div class="bulletin-board board reportBoard">
                    <div class="board-title">
                      简报看板

                      <div class="followGlobal">
                        <a-button-group>
                          <a-button>今日</a-button>
                          <a-button>本周</a-button>
                          <a-button>本月</a-button>
                        </a-button-group>
                      </div>
                    </div>

                    <div class="item-list">
                      <div class="list-item">
                        <span class="item-icon">
                          <div
                            class="icon-bg"
                            style="background-color: rgb(247, 113, 108)"
                          ></div>
                          <i
                            class="icon-style iconfont icon-currency"
                            style="color: rgb(247, 113, 108)"
                          >
                          </i>
                        </span>
                        <div class="item-detail">
                          <div class="item-num">
                            <span
                              class="el-tooltip num through"
                              style="font-size: 20px"
                              >0</span
                            >
                          </div>
                          <div class="item-name word-break">
                            <span>新增客户</span>
                            <span class="unit"
                              >（{{ objData.customerCount }}个）
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="list-item">
                        <span class="item-icon">
                          <div
                            class="icon-bg"
                            style="background-color: rgb(247, 113, 108)"
                          ></div>
                          <i
                            class="icon-style iconfont icon-currency"
                            style="color: rgb(247, 113, 108)"
                          >
                          </i>
                        </span>
                        <div class="item-detail">
                          <div class="item-num">
                            <span
                              class="el-tooltip num through"
                              style="font-size: 20px"
                              >{{ objData.customerCount }}</span
                            >
                          </div>
                          <div class="item-name word-break">
                            <span>客户总数</span>
                            <span class="unit"
                              >（{{ objData.customerCount }}个）
                            </span>
                          </div>
                        </div>
                      </div>
                      <div class="list-item">
                        <span class="item-icon">
                          <div
                            class="icon-bg"
                            style="background-color: rgb(247, 113, 108)"
                          ></div>
                          <i
                            class="icon-style iconfont icon-currency"
                            style="color: rgb(247, 113, 108)"
                          ></i>
                        </span>
                        <div class="item-detail">
                          <div class="item-num">
                            <span
                              class="el-tooltip num through"
                              aria-describedby="el-tooltip-7417"
                              tabindex="0"
                              style="font-size: 20px"
                              >{{ objData.newCustomerCount }}</span
                            >
                          </div>
                          <div class="item-name word-break">
                            <span>待跟进</span>
                            <span class="unit"
                              >（{{ objData.newCustomerCount }}个）</span
                            >
                          </div>
                        </div>
                      </div>
                      <div class="list-item">
                        <span class="item-icon">
                          <div
                            class="icon-bg"
                            style="background-color: rgb(77, 172, 255)"
                          ></div>
                          <i
                            class="icon-style iconfont icon-salesOpportunity"
                            style="color: rgb(77, 172, 255)"
                          ></i>
                        </span>
                        <div class="item-detail">
                          <div class="item-num">
                            <span
                              class="el-tooltip num through"
                              aria-describedby="el-tooltip-6590"
                              tabindex="0"
                              style="font-size: 20px"
                              >{{ objData.customerCount || 0 }}</span
                            >
                          </div>
                          <div class="item-name word-break">
                            <span>续费数</span>
                            <span class="unit"
                              >（{{ objData.customerCount || 0 }}个）</span
                            >
                          </div>
                        </div>
                      </div>
                      <div class="list-item">
                        <span class="item-icon">
                          <div
                            class="icon-bg"
                            style="background-color: rgb(77, 172, 255)"
                          ></div>
                          <i
                            class="icon-style iconfont icon-salesOpportunity"
                            style="color: rgb(77, 172, 255)"
                          ></i>
                        </span>
                        <div class="item-detail">
                          <div class="item-num">
                            <span
                              class="el-tooltip num through"
                              aria-describedby="el-tooltip-9520"
                              tabindex="0"
                              style="font-size: 20px"
                              >{{ objData.followCount || 0 }}</span
                            >
                          </div>
                          <div class="item-name word-break">
                            <span>订单金额</span>
                            <span class="unit"
                              >（{{ objData.followCount || 0 }}次）</span
                            >
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="index-main-left-item">
            <div style="position: relative">
              <div>
                <div class="left-board">
                  <div class="PK-board board pk">
                    <div class="board-title title-size">
                      <span class="board-name"
                        >待跟进（{{ objData.planDataCount }}）</span
                      >
                      <span
                        class="board-background"
                        style="cursor: pointer"
                      ></span>

                      <div class="followGlobal">
                        <span class="clickArea">
                          <a class="more" @click="openMore"
                            >更多 <icon-double-right
                          /></a>
                        </span>
                      </div>
                    </div>
                    <div style="display: inline"></div>

                    <div>
                      <div class="board-info">
                        <div class="board-none" v-if="planArr.length == 0">
                          今日暂无跟进计划
                        </div>
                        <div
                          v-for="(item, k) in planArr"
                          :key="k"
                          class="line-plan"
                        >
                          <div>
                            <a
                              ><i class="el-icon-user-solid"></i
                              >{{ item.userName }}</a
                            >
                          </div>
                          <div>{{ item.followName }}</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div class="index-column-main-right">
          <div class="index-main-right-item">
            <div style="position: relative">
              <div>
                <div class="visitor-plan-board" sales-report="[object Object]">
                  <div class="date-picker">
                    <a-calendar v-model="currentDate" :modes="['month']">
                      <!-- <template #default="record">
                        {{ record }}
                        <p @click="planClick(record)">
                          {{ record.date }}
                        </p></template > -->
                     
                    </a-calendar>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
<style>
.index .arco-calendar-month-row
{
  height:80px !important;
}
</style>
<style scoped>


.index .index-column-main .index-column-main-bottom {
  display: flex;
  height: calc(100% - 50px);
  overflow: auto;
}

.index .index-column-main .index-column-main-bottom .index-column-main-left {
  flex: 1;
}

.index
  .index-column-main
  .index-column-main-bottom
  .index-column-main-left
  .index-main-left-item:last-child {
  padding-bottom: 10px;
}

.index .index-column-main .index-column-main-bottom .index-column-main-right {
  flex: 0 0 auto;
  margin: 0 0 0 10px;
  width: 460px;
}

.index
  .index-column-main
  .index-column-main-bottom
  .index-column-main-right
  .index-main-right-item {
  overflow: hidden;
}

.admin-notice {
  align-items: center;
  display: flex;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  word-break: break-all;
}

.select-item_box {
  display: flex;
  justify-content: center;
}

.select-item_box .select-form__multi-select {
  border: 1px solid #e5e6eb;
  border-radius: 4px;
  color: #969799;
  cursor: pointer;
  display: flex;
  height: 24px;
  justify-content: center;
  line-height: 24px;
  min-height: 24px;
}

.select-item_box .select-form__multi-select .el-tag,
.select-item_box .select-form__multi-select .tagsNum {
  height: 18px !important;
  line-height: 18px;
}

.select-item_box .select-form__multi-select .placeholder {
  height: 24px;
  line-height: 24px;
}

.select-item_box .select-form__multi-select:hover {
  color: #b71f2e;
}

.select-item_box .select-item__time {
  border: 1px solid #e5e6eb;
  border-radius: 4px;
  color: #969799;
  cursor: pointer;
  height: 24px;
  line-height: 24px;
}

.select-item_box .select-item__time .detail {
  color: #969799 !important;
}

.select-item_box .select-item__time .arrow-icon {
  vertical-align: text-top;
}

.select-item_box .select-item__time:hover {
  color: #b71f2e;
}

.select-item_box .select-item__time:active .detail {
  color: #ff6a00 !important;
}

.select-item_box .select-item__time:active .arrow-icon {
  color: #ff6a00;
  vertical-align: text-top;
}

.select-item_box .select-item__time:focus-within {
  border: 1px solid #ff6a00;
}

.clear-icon {
  color: #969799;
  height: 24px;
  margin-bottom: 14px;
  margin-right: 5px;
  padding: 0;
  width: 24px;
}

.clear-icon :hover {
  color: #ff6a00;
}

.index .board {
  background: #fff;
  margin-bottom: 10px;
  min-width: 750px;
  padding-top: 16px;
}

.index .board .board-title {
  border-bottom: 1px solid #e5e6eb;
  color: #323233;
  font-size: 16px;
  padding: 0 20px 16px;
  position: relative;
}

.index .board .board-title .board-time {
  background: #f2f3f5;
  border-radius: 2px;
  padding: 2px 6px;
}

.index .board .board-title span {
  color: #969799;
  font-size: 12px;
  margin-left: 15px;
  position: relative;
}

.index .board .board-title span .time-selector {
  left: 0;
  position: absolute;
}

.index .board .board-title span .time-selector span {
  color: #646566;
  font-size: 0;
}

.index .board .board-title .followGlobal {
  display: inline-block;

  position: absolute;
  right: 50px;

  top: 0;
}

.index .board .board-title .followGlobal .clickArea {
  cursor: pointer;
  font-size: 13px;
  user-select: none;
}

.index .board .board-title .followGlobal .clickArea .checkBtn {
  color: #e5e6eb;
  font-size: 16px;
}

.index .board .board-title .followGlobal .clickArea .active {
  color: #ed924f;
}

.index .board .board-title .more {
  color: #969799;
  cursor: pointer;
  width: 100px;
  font-size: 13px;
  position: absolute;
  top: 0;
}

.index .board .no-data {
  color: #646566;
  font-size: 14px;
  height: 280px;
  line-height: 280px;
  margin: 0 auto;
  text-align: center;
  width: 750px;
}

.item-list {
  border-bottom: 2px solid #e9ecf1;
  min-height: 100px;
}

.item-list:last-child {
  border: none;
}

@media screen and (min-width: 1680px) {
  .item-list .list-item {
    width: 16%;
  }
}

@media screen and (max-width: 1680px) and (min-width: 1380px) {
  .item-list .list-item {
    width: 33%;
  }
}

@media screen and (max-width: 1380px) {
  .item-list .list-item {
    width: 33%;
  }
}

.item-list .list-item {
  display: inline-flex;
  height: 100%;
  margin: 30px 0;
}

.item-list .list-item:before {
  border-left: 1px solid #e5e6eb;
  content: "";
  height: 50px;
}

.item-list .list-item .item-icon {
  border-radius: 8px;
  display: inline-block;
  height: 32px;
  line-height: 32px;
  margin: auto 0 auto 20px;
  position: relative;
  text-align: center;
  width: 32px;
}

.item-list .list-item .item-icon .icon-bg {
  border-radius: 8px;
  height: 100%;
  left: 0;
  opacity: 0.1;
  position: absolute;
  top: 0;
  width: 100%;
  z-index: 1;
}

.item-list .list-item .item-icon .icon-style {
  color: #fff;
  font-size: 16px;
  left: 50%;
  line-height: 32px;
  position: absolute;
  top: 50%;
  transform: translate(-50%, -50%);
  z-index: 50;
}

.item-list .list-item .blue {
  background-color: #74c3ff;
}

.item-list .list-item .purple {
  background-color: #a871e3;
}

.item-list .list-item .orange {
  background-color: #fa6;
}

.item-list .list-item .green {
  background-color: #4bcc6d;
}

.item-list .list-item .item-detail {
  display: inline-block;
  line-height: 1;
  margin: 0 10px 0 14px;
  width: calc(100% - 76px);
}

.item-list .list-item .item-detail .item-num {
  word-wrap: break-word;
  color: #646566;
  font-size: 20px;
  padding: 6px 0;
  word-break: break-all;
}

.item-list .list-item .item-detail .item-num .num {
  word-wrap: break-word;
  display: inline-block;
  word-break: break-all;
}

.item-list .list-item .item-detail .item-num .num.through {
  color: #323233;
  cursor: pointer;
}

.item-list .list-item .item-detail .item-num .unit {
  font-size: 14px;
  margin-left: 5px;
}

.item-list .list-item .item-detail .item-name {
  color: #969799;
  font-size: 12px;
  padding-bottom: 6px;
}

.item-list .list-item .item-detail .item-name .info-icon {
  cursor: pointer;
  font-size: 14px;
  margin-left: 4px;
}

.popover-text {
  font-size: 12px;
  text-align: center;
}

.PK-board {
  border-radius: 4px;
  min-height: 300px;
}

 
 

.PK-board .title-size {
  font-size: 0;
}

.PK-board .board-name {
  color: #333 !important;
  font-size: 16px !important;
  margin: 0 !important;
}

.PK-board .show-time-selector {
  background: #f2f3f5;
  margin-left: 0 !important;
  padding: 2px 6px 2px 1px;
}

.PK-board .board-background {
  background: #f2f3f5;
  padding: 2px 0 2px 6px;
}

.customer-board .board-content .board-info {
  color: #646566;
  display: inline-block;
  font-size: 12px;
  margin-left: 40px;
  margin-top: 45px;
  vertical-align: top;
  padding: 0px 20px;
}

.customer-board .board-content .board-info .board-item {
  display: inline-block;
  margin-bottom: 30px;
  width: 160px;
}

.customer-board .board-content .board-info .board-item .item-detail {
  color: #646566;
  margin-bottom: 6px;
}

.customer-board
  .board-content
  .board-info
  .board-item
  .item-detail
  .board-item-value {
  display: inline-block;
  font-size: 20px;
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.customer-board
  .board-content
  .board-info
  .board-item
  .item-detail
  .board-item-value.through {
  color: #248df5;
  cursor: pointer;
}

.customer-board .board-content .board-info .board-item .info-icon {
  color: #969799;
  cursor: pointer;
  font-size: 14px;
  margin-left: 4px;
}

.customer-board .num-format {
  color: #969799 !important;
  cursor: pointer;
  font-size: 16px;
  position: absolute !important;
  right: 40px !important;
  top: 0;
  transform: none !important;
}

.board-content {
  margin: 0 auto;
  width: 750px;
}

.index .index-column-main .index-column-main-bottom .index-column-main-right {
  flex: 0 0 auto;
  margin: 0 0 0 10px;
  width: 460px;
}

.index
  .index-column-main
  .index-column-main-bottom
  .index-column-main-right
  .index-main-right-item {
  overflow: hidden;
}

.visitor-plan-board {
  background: #fff;
  border-radius: 4px;
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  margin-bottom: 10px;
  width: 100%;
}

.visitor-plan-board .board-title {
  align-items: center;
  border-bottom: 1px solid #e5e6eb;
  border-top: 1px solid #e5e6eb;
  color: #323233;
  display: flex;
  flex: 0 0 auto;
  font-size: 16px;
  height: 52px;
  justify-content: space-between;
  margin: 0 20px;
  font-weight: 400;
}

.board-title .more {
  color: #b71f2e;
  cursor: pointer;
  font-size: 14px;
}

.board-btn-list {
  align-items: center;
  border-top: 1px solid #edf0f3;
  display: flex;
  flex: 0 0 auto;
  height: 50px;
  justify-content: center;
  padding: 0 20px;
}

.board-info {
  box-sizing: border-box;
  color: #969799;
  font-size: 12px;
  height: 155px;
  margin: 16px 20px;
  overflow-x: hidden;
  overflow-y: scroll;
  overflow-y: auto;
  padding-left: 1px;
  width: 320px;
}

.visitor-plan-board .board-info .board-info-item {
  display: flex;
}

.visitor-plan-board .board-info .board-info-item .board-info-time {
  align-items: center;
  color: #646566;
  display: flex;
  flex: 0 0 auto;
  flex-direction: column;
  font-size: 14px;
  position: relative;
}

.visitor-plan-board .board-info .board-info-item .board-info-time:before {
  background: #e8e8e8;
  content: "";
  height: 100%;
  position: absolute;
  right: -15px;
  top: 0;
  width: 1px;
}

.visitor-plan-board .board-info .board-info-item .board-info-time:after {
  background: #e8e8e8;
  border-radius: 50%;
  content: "";
  height: 5px;
  position: absolute;
  right: -17px;
  top: 5px;
  width: 5px;
}

.visitor-plan-board
  .board-info
  .board-info-item
  .board-info-time
  .board-info-data {
  color: #969799;
  font-size: 12px;
  margin-top: 3px;
}

.visitor-plan-board .board-info .board-info-item .board-info-content {
  color: #646566;
  flex: 1;
  font-size: 12px;
  margin-left: 30px;
  overflow: hidden;
  padding-bottom: 15px;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.visitor-plan-board
  .board-info
  .board-info-item
  .board-info-content
  .board-content-title {
  font-size: 14px;
  font-weight: 700;
}

.visitor-plan-board
  .board-info
  .board-info-item
  .board-info-content
  .board-content-text {
  margin-bottom: 8px;
}

.visitor-plan-board .board-info .el-timeline-item__node--normal {
  background: #b71f2e;
}

.visitor-plan-board .board-info .el-timeline-item__timestamp {
  color: #646566;
}

.visitor-plan-board .board-info .board-name {
  color: #646566;
  font-size: 14px;
  left: 100px;
  overflow: hidden;
  position: absolute;
  text-overflow: ellipsis;
  top: 4px;
  white-space: nowrap;
  width: 210px;
}

.visitor-plan-board .board-info .board-none {
  color: #969799;
  font-size: 14px;
  margin-top: 60px;
  text-align: center;
  padding: 0px 20px;
}

.visitor-plan-board .time-line-show .time-item {
  align-items: flex-start;
  position: relative;
}

.visitor-plan-board .time-line-show .time-item .time-circle {
  background: rgba(255, 142, 61, 0.5);
  border-radius: 50%;
  display: inline-block;
  height: 8px;
  left: 0;
  margin-top: 2px;
  position: absolute;
  top: 0;
  width: 8px;
  z-index: 99;
}

.visitor-plan-board .time-line-show .time-item:before {
  border-left: 2px solid #e5e6eb;
  content: "";
  height: 73px;
  left: 3px;
  position: absolute;
  top: 9px;
}

.visitor-plan-board .time-line-show .time-item:last-child:before {
  border: none;
}

.visitor-plan-board .time-line-show .time-right {
  margin-left: 24px;
}

.visitor-plan-board .time-line-show .time-title {
  align-items: center;
  color: #646566;
  display: flex;
  font-size: 14px;
}

.visitor-plan-board .time-line-show .time-name {
  color: #323233;
  font-size: 14px;
  margin-left: 16px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 220px;
}
 
 
</style>
