import { request } from '@/utils/request';
/**
 * 体验课管理 API JS
 */
export default {
    /**
     * 获取体验课管理分页列表
     * @returns
     */
    getList(params = {}) {
        return request({
            url: 'course/exp/index',
            method: 'get',
            params,
        });
    },
    /**
     * 添加体验课管理
     * @returns
     */
    save(data = {}) {
        return request({
            url: 'course/exp/save',
            method: 'post',
            data,
        });
    },
    /**
     * 更新体验课管理数据
     * @returns
     */
    update(id, data = {}) {
        return request({
            url: `course/exp/update/${id}`,
            method: 'put',
            data,
        });
    },
    /**
     * 读取体验课管理
     * @returns
     */
    read(data = {}) {
        return request({
            url: 'course/exp/read',
            method: 'get',
            data,
        });
    },
    /**
     * 将体验课管理删除，有软删除则移动到回收站
     * @returns
     */
    deletes(data) {
        return request({
            url: 'course/exp/delete',
            method: 'delete',
            data,
        });
    },
};
