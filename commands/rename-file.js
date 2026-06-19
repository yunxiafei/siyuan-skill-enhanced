/**
 * 重命名文件指令
 * 在 Siyuan Notes 中重命名文件
 */

/**
 * 指令配置
 */
const command = {
  name: 'rename-file',
  description: '重命名文件',
  usage: 'rename-file <path> <newPath>',

  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.path - 原文件路径
   * @param {string} args.newPath - 新文件路径
   * @returns {Promise<Object>} 执行结果
   */
  async execute(skill, args = {}) {
    try {
      const { path, newPath } = args;

      if (!path) {
        return {
          success: false,
          error: '原文件路径不能为空',
          message: '重命名文件失败：原文件路径不能为空'
        };
      }

      if (!newPath) {
        return {
          success: false,
          error: '新文件路径不能为空',
          message: '重命名文件失败：新文件路径不能为空'
        };
      }

      const response = await skill.fileManager.renameFile(path, newPath);

      return {
        success: true,
        data: response,
        message: '文件重命名成功'
      };
    } catch (error) {
      console.error('重命名文件失败:', error);
      return {
        success: false,
        error: error.message,
        message: '重命名文件失败'
      };
    }
  }
};

module.exports = command;
