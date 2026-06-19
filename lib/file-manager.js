/**
 * 文件管理器
 * 提供文件和资产的 CRUD 操作
 */

/**
 * FileManager 类
 * 管理文件和资产的上传、下载、删除、重命名等操作
 */
class FileManager {
  /**
   * 构造函数
   * @param {Object} connector - Siyuan 连接器实例
   */
  constructor(connector) {
    this.connector = connector;
  }

  /**
   * 获取文件
   * @param {string} path - 文件路径
   * @returns {Promise<Object>} 文件内容
   */
  async getFile(path) {
    return this.connector.request('/api/file/getFile', { path });
  }

  /**
   * 上传文件（Multipart）
   * @param {string} path - 文件路径
   * @param {boolean} isDir - 是否为目录
   * @param {number|null} modTime - 修改时间戳（可选）
   * @returns {Promise<Object>} 上传结果
   */
  async putFile(path, isDir = false, modTime = null) {
    const data = { path, isDir };
    if (modTime) data.modTime = modTime;
    return this.connector.request('/api/file/putFile', data);
  }

  /**
   * 删除文件
   * @param {string} path - 文件路径
   * @returns {Promise<Object>} 删除结果
   */
  async removeFile(path) {
    return this.connector.request('/api/file/removeFile', { path });
  }

  /**
   * 重命名文件
   * @param {string} path - 原文件路径
   * @param {string} newPath - 新文件路径
   * @returns {Promise<Object>} 重命名结果
   */
  async renameFile(path, newPath) {
    return this.connector.request('/api/file/renameFile', { path, newPath });
  }

  /**
   * 上传资产（Multipart）
   * @param {string} assetsDirPath - 资产目录路径
   * @param {Array<string>} filePaths - 文件路径列表
   * @returns {Promise<Object>} 上传结果
   */
  async uploadAsset(assetsDirPath, filePaths = []) {
    return this.connector.request('/api/asset/upload', { assetsDirPath, filePaths });
  }
}

module.exports = FileManager;
