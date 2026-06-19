/**
 * 块展开命令
 * 在 Siyuan Notes 中展开指定块
 */

const Permission = require('../utils/permission');

/**
 * 命令配置
 */
const command = {
  name: 'unfold-block',
  description: '在 Siyuan Notes 中展开指定块',
  usage: 'unfold-block <blockId>',
  
  /**
   * 执行命令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 命令参数
   * @param {string} args.id - 块ID
   * @returns {Promise<Object>} 操作结果
   */
  execute: async (skill, args = {}) => {
    const { id } = args;
    
    if (!id) {
      return {
        success: false,
        error: '缺少必要参数',
        message: '必须提供 id 参数\n用法: siyuan unfold-block <blockId>'
      };
    }
    
    const permissionHandler = Permission.createPermissionWrapper(async (skill, args, notebookId) => {
      try {
        const result = await skill.connector.request('/api/block/unfoldBlock', { id });
        
        console.log('API 响应:', JSON.stringify(result, null, 2));
        
        if (result === null || result === undefined || 
            (result && (result.code === 0 || (Array.isArray(result) && result.length > 0))) || 
            (typeof result === 'object' && result !== null && Object.keys(result).length === 0)) {
          
          return {
            success: true,
            data: {
              id,
              operation: 'unfold',
              timestamp: Date.now(),
              notebookId
            },
            message: '块展开成功'
          };
        }
        
        return {
          success: false,
          error: '块展开失败',
          message: '块展开失败'
        };
      } catch (error) {
        console.error('展开块失败:', error);
        return {
          success: false,
          error: error.message,
          message: '展开块失败'
        };
      }
    }, {
      type: 'block',
      idParam: 'id',
      defaultNotebook: skill.config.defaultNotebook
    });
    
    return permissionHandler(skill, args);
  }
};

module.exports = command;
