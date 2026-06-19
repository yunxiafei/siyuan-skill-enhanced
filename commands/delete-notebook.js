/**
 * 删除笔记本指令
 */
const command = {
  name: 'delete-notebook',
  description: '删除笔记本',
  usage: 'delete-notebook <notebookId>',

  async execute(skill, args = {}) {
    try {
      const notebookId = args.notebookId || '';
      if (!notebookId) {
        return {
          success: false,
          error: '请提供笔记本 ID',
          message: '删除笔记本失败：缺少笔记本ID'
        };
      }

      await skill.notebookManager.removeNotebook(notebookId);

      return {
        success: true,
        timestamp: Date.now(),
        message: '笔记本删除成功'
      };
    } catch (error) {
      console.error('删除笔记本失败:', error);
      return {
        success: false,
        error: error.message,
        message: '删除笔记本失败'
      };
    }
  }
};

module.exports = command;
