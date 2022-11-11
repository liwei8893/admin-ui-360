import { request } from '@/utils/request';
/**
 * 课程报名配置表 API JS
 */
export default {
    /**
     * 获取课程报名配置表分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'course/signupConfig/index',
            method: 'get',
            params,
        });
    },
    /**
     * 添加课程报名配置表
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'course/signupConfig/save',
            method: 'post',
            data,
        });
    },
    /**
     * 更新课程报名配置表数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: `course/signupConfig/update/${id}`,
            method: 'put',
            data,
        });
    },
    /**
     * 读取课程报名配置表
     * @returns
     */
    read(data = {}) {
        return request({
            url: 'course/signupConfig/read',
            method: 'get',
            data,
        });
    },
    /**
     * 将课程报名配置表删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'course/signupConfig/delete',
            method: 'delete',
            data,
        });
    },
    /**
     * 从回收站获取课程报名配置表数据列表
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'course/signupConfig/recycle',
            method: 'get',
            params,
        });
    },
    /**
     * 恢复课程报名配置表数据
     * @returns
     */
    recoverys(data) {
        return request({
            url: 'course/signupConfig/recovery',
            method: 'put',
            data,
        });
    },
    /**
     * 真实删除课程报名配置表
     * @returns
     */
    realDeletes(data) {
        return request({
            url: 'course/signupConfig/realDelete',
            method: 'delete',
            data,
        });
    },
    /**
     * 更改课程报名配置表数据
     * @returns
     */
    changeStatus(data = {}) {
        return request({
            url: 'course/signupConfig/changeStatus',
            method: 'put',
            data,
        });
    },
    /**
     * 修改课程报名配置表数值数据，自增自减
     * @returns
     */
    numberOperation(data = {}) {
        return request({
            url: 'course/signupConfig/numberOperation',
            method: 'put',
            data,
        });
    },
    /**
     * 课程报名配置表导入
     * @returns
     */
    importExcel(data = {}) {
        return request({
            url: 'course/signupConfig/import',
            method: 'post',
            data,
        });
    },
    /**
     * 课程报名配置表下载模板
     * @returns
     */
    downloadTemplate() {
        return request({
            url: 'course/signupConfig/downloadTemplate',
            method: 'post',
            responseType: 'blob',
        });
    },
    /**
     * 课程报名配置表导出
     * @returns
     */
    exportExcel(params = {}) {
        return request({
            url: 'course/signupConfig/export',
            method: 'post',
            responseType: 'blob',
            params,
        });
    },
};
