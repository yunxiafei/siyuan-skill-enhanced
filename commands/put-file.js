/**
 * 上传文件指令
 * 向 Siyuan Notes 上传文件
 */

/**
 * 指令配置
 */
const command = {
  name: 'put-file',
  description: '上传文件到指定路径',
  usage: 'put-file <path> [isDir]',

  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.path - 文件路径
   * @param {boolean} args.isDir - 是否为目录（可选，默认 false）
   * @returns {Promise<Object>} 执行结果
   */
  async execute(skill, args = {}) {
    try {
      const { path, isDir = false } = args;

      if (!path) {
        return {
          success: false,
          error: '文件路径不能为空',
          message: '上传文件失败：文件路径不能为空'
        };
      }

      const response = await skill.fileManager.putFile(path, isDir);

      return {
        success: true,
        data: response,
        message: '文件上传成功'
      };
    } catch (error) {
      console.error('上传文件失败:', error);
      return {
        success: false,
        error: error.message,
        message: '上传文件失败'
      };
    }
  }
};

module.exports = command;
