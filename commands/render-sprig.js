/**
 * 渲染 Sprig 模板指令
 * 在 Siyuan Notes 中渲染 Sprig 模板内容
 */

/**
 * 指令配置
 */
const command = {
  name: 'render-sprig',
  description: '渲染 Sprig 模板内容',
  usage: 'render-sprig <template>',
  
  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.template - 模板内容
   * @returns {Promise<Object>} 渲染结果
   */
  async execute(skill, args = {}) {
    try {
      const { template } = args;
      
      if (!template) {
        return {
          success: false,
          error: '模板内容不能为空',
          message: '渲染 Sprig 模板失败：模板内容不能为空'
        };
      }

      const response = await skill.templateManager.renderSprig(template);
      
      return {
        success: true,
        data: response,
        message: 'Sprig 模板渲染成功'
      };
    } catch (error) {
      console.error('渲染 Sprig 模板失败:', error);
      return {
        success: false,
        error: error.message,
        message: '渲染 Sprig 模板失败'
      };
    }
  }
};

module.exports = command;
