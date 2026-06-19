/**
 * 设置笔记本配置指令
 */
const command = {
  name: 'set-notebook-conf',
  description: '设置笔记本配置',
  usage: 'set-notebook-conf <notebookId> <conf>',

  async execute(skill, args = {}) {
    try {
      const notebookId = args.notebookId || '';
      const conf = args.conf || null;
      if (!notebookId) {
        return {
          success: false,
          error: '请提供笔记本ID',
          message: '设置笔记本配置失败：缺少 notebookId'
        };
      }
      if (!conf) {
        return {
          success: false,
          error: '请提供配置对象',
          message: '设置笔记本配置失败：缺少 conf'
        };
      }

      const result = await skill.notebookManager.setNotebookConf(notebookId, conf);

      return {
        success: true,
        data: result.data,
        timestamp: Date.now(),
        message: '笔记本配置已更新'
      };
    } catch (error) {
      console.error('设置笔记本配置失败:', error);
      return {
        success: false,
        error: error.message,
        message: '设置笔记本配置失败'
      };
    }
  }
};

module.exports = command;
