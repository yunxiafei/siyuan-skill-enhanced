/**
 * 通知管理器
 * 提供推送消息和错误通知功能
 */

/**
 * NotificationManager 类
 * 管理通知信息的推送操作
 */
class NotificationManager {
  /**
   * 构造函数
   * @param {Object} connector - Siyuan 连接器实例
   */
  constructor(connector) {
    this.connector = connector;
  }

  /**
   * 推送普通消息
   * @param {string} msg - 消息内容
   * @param {number} timeout - 显示时长（毫秒），默认 7000
   * @returns {Promise<Object>} 操作结果
   */
  async pushMsg(msg, timeout = 7000) {
    return this.connector.request('/api/notification/pushMsg', { msg, timeout });
  }

  /**
   * 推送错误消息
   * @param {string} msg - 错误消息内容
   * @param {number} timeout - 显示时长（毫秒），默认 7000
   * @returns {Promise<Object>} 操作结果
   */
  async pushErrMsg(msg, timeout = 7000) {
    return this.connector.request('/api/notification/pushErrMsg', { msg, timeout });
  }
}

module.exports = NotificationManager;
