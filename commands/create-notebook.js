/**
 * 创建笔记本指令
 */
const command = {
  name: 'create-notebook',
  description: '创建新笔记本',
  usage: 'create-notebook <name>',

  async execute(skill, args = {}) {
    try {
      const name = args.name || '';
      if (!name) {
        return {
          success: false,
          error: '请提供笔记本名称',
          message: '创建笔记本失败：缺少名称'
        };
      }

      const result = await skill.notebookManager.createNotebook(name);

      return {
        success: true,
        data: result.data,
        timestamp: Date.now(),
        message: `笔记本 "${name}" 创建成功`
      };
    } catch (error) {
      console.error('创建笔记本失败:', error);
      return {
        success: false,
        error: error.message,
        message: '创建笔记本失败'
      };
    }
  }
};

module.exports = command;
