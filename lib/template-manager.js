/**
 * 模板管理器
 * 提供模板渲染功能
 */

/**
 * TemplateManager 类
 * 管理模板的渲染操作
 */
class TemplateManager {
  /**
   * 构造函数
   * @param {Object} connector - Siyuan 连接器实例
   */
  constructor(connector) {
    this.connector = connector;
  }

  /**
   * 渲染模板
   * @param {string} id - 模板 ID
   * @param {string} path - 目标文档路径
   * @returns {Promise<Object>} 渲染结果
   */
  async render(id, path) {
    return this.connector.request('/api/template/render', { id, path });
  }

  /**
   * 渲染 Sprig 模板
   * @param {string} template - 模板内容
   * @returns {Promise<Object>} 渲染结果
   */
  async renderSprig(template) {
    return this.connector.request('/api/template/renderSprig', { template });
  }
}

module.exports = TemplateManager;
