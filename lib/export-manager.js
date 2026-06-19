/**
 * 导出管理器
 * 提供资源导出功能
 */

/**
 * ExportManager 类
 * 管理资源的导出操作
 */
class ExportManager {
  /**
   * 构造函数
   * @param {Object} connector - Siyuan 连接器实例
   */
  constructor(connector) {
    this.connector = connector;
  }

  /**
   * 导出资源
   * @param {Array<string>} paths - 需要导出的路径列表
   * @param {string} name - 导出文件名，默认为空
   * @returns {Promise<Object>} 导出结果
   */
  async exportResources(paths, name = '') {
    return this.connector.request('/api/export/exportResources', { paths, name });
  }
}

module.exports = ExportManager;
