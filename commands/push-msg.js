/**
 * 推送消息指令
 * 向 Siyuan Notes 推送普通通知消息
 */

/**
 * 指令配置
 */
const command = {
  name: 'push-msg',
  description: '向 Siyuan Notes 推送普通通知消息',
  usage: 'push-msg <msg> [timeout]',
  
  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.msg - 消息内容
   * @param {number} args.timeout - 显示时长（毫秒），默认 7000
   * @returns {Promise<Object>} 操作结果
   */
  async execute(skill, args = {}) {
    try {
      const { msg, timeout = 7000 } = args;
      
      if (!msg) {
        return {
          success: false,
          error: '消息内容不能为空',
          message: '推送消息失败：消息内容不能为空'
        };
      }

      const response = await skill.notificationManager.pushMsg(msg, timeout);
      
      return {
        success: true,
        data: response,
        message: `消息已推送: ${msg}`
      };
    } catch (error) {
      console.error('推送消息失败:', error);
      return {
        success: false,
        error: error.message,
        message: '推送消息失败'
      };
    }
  }
};

module.exports = command;
