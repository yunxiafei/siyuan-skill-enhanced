/**
 * 渲染模板指令
 * 使用指定模板 ID 和目标路径渲染模板
 */

/**
 * 指令配置
 */
const command = {
  name: 'render-template',
  description: '使用指定模板渲染文档',
  usage: 'render-template <id> <path>',
  
  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.id - 模板 ID
   * @param {string} args.path - 目标文档路径
   * @returns {Promise<Object>} 渲染结果
   */
  async execute(skill, args = {}) {
    try {
      const { id, path } = args;
      
      if (!id) {
        return {
          success: false,
          error: '模板 ID 不能为空',
          message: '渲染模板失败：模板 ID 不能为空'
        };
      }
      
      if (!path) {
        return {
          success: false,
          error: '目标路径不能为空',
          message: '渲染模板失败：目标路径不能为空'
        };
      }

      const response = await skill.templateManager.render(id, path);
      
      return {
        success: true,
        data: response,
        message: `模板渲染成功`
      };
    } catch (error) {
      console.error('渲染模板失败:', error);
      return {
        success: false,
        error: error.message,
        message: '渲染模板失败'
      };
    }
  }
};

module.exports = command;
