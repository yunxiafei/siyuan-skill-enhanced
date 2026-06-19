/**
 * 导出资源指令
 * 从 Siyuan Notes 导出指定路径的资源
 */

/**
 * 指令配置
 */
const command = {
  name: 'export-resources',
  description: '导出指定路径的资源',
  usage: 'export-resources <paths> [name]',
  
  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {Array<string>|string} args.paths - 需要导出的路径列表（或单个路径字符串）
   * @param {string} args.name - 导出文件名（可选）
   * @returns {Promise<Object>} 导出结果
   */
  async execute(skill, args = {}) {
    try {
      let { paths, name = '' } = args;
      
      if (!paths) {
        return {
          success: false,
          error: '导出路径不能为空',
          message: '导出资源失败：导出路径不能为空'
        };
      }

      // 如果 paths 是字符串，转换为数组
      if (typeof paths === 'string') {
        paths = [paths];
      }

      const response = await skill.exportManager.exportResources(paths, name);
      
      return {
        success: true,
        data: response,
        message: `资源导出成功`
      };
    } catch (error) {
      console.error('导出资源失败:', error);
      return {
        success: false,
        error: error.message,
        message: '导出资源失败'
      };
    }
  }
};

module.exports = command;
