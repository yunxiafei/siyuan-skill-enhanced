/**
 * 笔记本管理器
 * 提供笔记本相关的核心功能
 */

/**
 * NotebookManager 类
 * 管理笔记本的获取、创建、删除等操作
 */
class NotebookManager {
  /**
   * 构造函数
   * @param {Object} connector - Siyuan 连接器实例
   */
  constructor(connector) {
    this.connector = connector;
  }

  /**
   * 获取所有笔记本
   * @returns {Promise<Object>} 笔记本列表
   */
  async getNotebooks() {
    const response = await this.connector.request('/api/notebook/lsNotebooks');
    const notebooks = response?.notebooks || [];

    return {
      success: true,
      data: notebooks
    };
  }

  /**
   * 打开笔记本
   * @param {string} notebookId - 笔记本ID
   * @returns {Promise<Object>} 操作结果
   */
  async openNotebook(notebookId) {
    await this.connector.request('/api/notebook/openNotebook', { notebook: notebookId });
    return { success: true };
  }

  /**
   * 关闭笔记本
   * @param {string} notebookId - 笔记本ID
   * @returns {Promise<Object>} 操作结果
   */
  async closeNotebook(notebookId) {
    await this.connector.request('/api/notebook/closeNotebook', { notebook: notebookId });
    return { success: true };
  }

  /**
   * 获取笔记本配置
   * @param {string} notebookId - 笔记本ID
   * @returns {Promise<Object>} 笔记本配置
   */
  async getNotebookConf(notebookId) {
    const conf = await this.connector.request('/api/notebook/getNotebookConf', { notebook: notebookId });

    return {
      success: true,
      data: conf
    };
  }

  /**
   * 创建新笔记本
   * @param {string} name - 笔记本名称
   * @returns {Promise<Object>} 创建结果（含 notebook 对象）
   */
  async createNotebook(name) {
    const result = await this.connector.request('/api/notebook/createNotebook', { name });
    return {
      success: true,
      data: result
    };
  }

  /**
   * 删除笔记本
   * @param {string} notebookId - 笔记本 ID
   * @returns {Promise<Object>} 删除结果
   */
  async removeNotebook(notebookId) {
    await this.connector.request('/api/notebook/removeNotebook', { notebook: notebookId });
    return { success: true };
  }

  /**
   * 重命名笔记本
   * @param {string} notebookId - 笔记本ID
   * @param {string} name - 新名称
   * @returns {Promise<Object>} 操作结果
   */
  async renameNotebook(notebookId, name) {
    await this.connector.request('/api/notebook/renameNotebook', { notebook: notebookId, name });
    return { success: true };
  }

  /**
   * 设置笔记本配置
   * @param {string} notebookId - 笔记本ID
   * @param {Object} conf - 配置对象
   * @returns {Promise<Object>} 设置结果
   */
  async setNotebookConf(notebookId, conf) {
    const result = await this.connector.request('/api/notebook/setNotebookConf', { notebook: notebookId, conf });
    return { success: true, data: result };
  }
}

module.exports = NotebookManager;
