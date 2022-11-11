import { request } from '@/utils/request';
/**
 * 积分管理 API JS
 */
export default {
    /**
     * 获取积分管理分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'score/shop/index',
            method: 'get',
            params,
        });
    },
    /**
     * 添加积分管理
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'score/shop/save',
            method: 'post',
            data,
        });
    },
    /**
     * 更新积分管理数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: `score/shop/update/${id}`,
            method: 'put',
            data,
        });
    },
    /**
     * 读取积分管理
     * @returns
     */
    read(data = {}) {
        return request({
            url: 'score/shop/read',
            method: 'get',
            data,
        });
    },
    /**
     * 将积分管理删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'score/shop/delete',
            method: 'delete',
            data,
        });
    },
    /**
     * 从回收站获取积分管理数据列表
     * @returns
     */
    getRecycleList(params = {}) {
        return request({
            url: 'score/shop/recycle',
            method: 'get',
            params,
        });
    },
    /**
     * 恢复积分管理数据
     * @returns
     */
    recoverys(data) {
        return request({
            url: 'score/shop/recovery',
            method: 'put',
            data,
        });
    },
    /**
     * 真实删除积分管理
     * @returns
     */
    realDeletes(data) {
        return request({
            url: 'score/shop/realDelete',
            method: 'delete',
            data,
        });
    },
};
