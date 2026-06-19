/**
 * 重命名笔记本指令
 */
const command = {
  name: 'rename-notebook',
  description: '重命名笔记本',
  usage: 'rename-notebook <notebookId> <name>',

  async execute(skill, args = {}) {
    try {
      const notebookId = args.notebookId || '';
      const name = args.name || '';
      if (!notebookId) {
        return {
          success: false,
          error: '请提供笔记本ID',
          message: '重命名笔记本失败：缺少 notebookId'
        };
      }
      if (!name) {
        return {
          success: false,
          error: '请提供新名称',
          message: '重命名笔记本失败：缺少 name'
        };
      }

      await skill.notebookManager.renameNotebook(notebookId, name);

      return {
        success: true,
        timestamp: Date.now(),
        message: `笔记本已重命名为 "${name}"`
      };
    } catch (error) {
      console.error('重命名笔记本失败:', error);
      return {
        success: false,
        error: error.message,
        message: '重命名笔记本失败'
      };
    }
  }
};

module.exports = command;
