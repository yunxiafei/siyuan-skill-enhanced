/**
 * 获取文件指令
 * 从 Siyuan Notes 获取指定路径的文件
 */

/**
 * 指令配置
 */
const command = {
  name: 'get-file',
  description: '获取指定路径的文件',
  usage: 'get-file <path>',

  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.path - 文件路径
   * @returns {Promise<Object>} 执行结果
   */
  async execute(skill, args = {}) {
    try {
      const { path } = args;

      if (!path) {
        return {
          success: false,
          error: '文件路径不能为空',
          message: '获取文件失败：文件路径不能为空'
        };
      }

      const response = await skill.fileManager.getFile(path);

      return {
        success: true,
        data: response,
        message: '文件获取成功'
      };
    } catch (error) {
      console.error('获取文件失败:', error);
      return {
        success: false,
        error: error.message,
        message: '获取文件失败'
      };
    }
  }
};

module.exports = command;
