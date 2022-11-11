import { request } from '@/utils/request';
/**
 * 课时详情表 API JS
 */
export default {
    /**
     * 获取课时详情表分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'course/basis/index',
            method: 'get',
            params,
        });
    },
    /**
     * 添加课时详情表
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'course/basis/save',
            method: 'post',
            data,
        });
    },
    /**
     * 更新课时详情表数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: `course/basis/update/${id}`,
            method: 'put',
            data,
        });
    },
    /**
     * 批量更新
     * @param data
     * @returns {*}
     */
    batchUpdate(data = {}) {
        return request({
            url: 'course/basis/batchUpdate',
            method: 'post',
            data,
        });
    },
    /**
     * 读取课时详情表
     * @returns
     */
    read(data = {}) {
        return request({
            url: 'course/basis/read',
            method: 'get',
            data,
        });
    },
    /**
     * 将课时详情表删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'course/basis/delete',
            method: 'delete',
            data,
        });
    },
    /**
     * 从回收站获取课时详情表数据列表
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'course/basis/recycle',
            method: 'get',
            params,
        });
    },
    /**
     * 恢复课时详情表数据
     * @returns
     */
    recoverys(data) {
        return request({
            url: 'course/basis/recovery',
            method: 'put',
            data,
        });
    },
    /**
     * 真实删除课时详情表
     * @returns
     */
    realDeletes(data) {
        return request({
            url: 'course/basis/realDelete',
            method: 'delete',
            data,
        });
    },
    /**
     * 更改课时详情表数据
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'course/basis/changeStatus',
            method: 'put',
            data,
        });
    },
    changeCourseStatus(data = {}) {
        return request({
            url: 'course/basis/changeCourseStatus',
            method: 'put',
            data,
        });
    },
    /**
     * 修改课时详情表数值数据，自增自减
     * @returns
     */
    numberOperation(data = {}) {
        return request({
            url: 'course/basis/numberOperation',
            method: 'put',
            data,
        });
    },
    /**
     * 课时详情表导入
     * @returns
     */
    importExcel(data = {}) {
        return request({
            url: 'course/basis/import',
            method: 'post',
            data,
        });
    },
    /**
     * 课时详情表下载模板
     * @returns
     */
    downloadTemplate() {
        return request({
            url: 'course/basis/downloadTemplate',
            method: 'post',
            responseType: 'blob',
        });
    },
    /**
     * 课时详情表导出
     * @returns
     */
    exportExcel(params = {}) {
        return request({
            url: 'course/basis/export',
            method: 'post',
            responseType: 'blob',
            params,
        });
    },
};
