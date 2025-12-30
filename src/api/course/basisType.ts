/**
 * 课程分类 API
 */

export default {
  /**
   * 获取课程分类列表
   */
  getList(params = {}) {
    return useHttp.Get<ResOptions>('course/basisType/index', { params })
  },

  /**
   * 获取课程分类选择树
   */
  tree() {
    return useHttp.Get<ResOptions>('course/basisType/tree')
  },

  /**
   * 添加课程分类
   */
  save(data = {}) {
    return useHttp.Post<ResOptions>('course/basisType/save', data)
  },

  /**
   * 更新课程分类数据
   */
  update(id: any, data = {}) {
    return useHttp.Put<ResOptions>(`course/basisType/update/${id}`, data)
  },

  /**
   * 读取课程分类详情
   */
  read(data = {}) {
    return useHttp.Get<ResOptions>('course/basisType/read', data)
  },

  /**
   * 更改课程分类状态
   */
  changeStatus(data = {}) {
    return useHttp.Put<ResOptions>('course/basisType/changeStatus', data)
  },
}
