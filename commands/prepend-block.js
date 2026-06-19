/**
 * 块前插入命令
 * 在 Siyuan Notes 中指定块前插入内容
 */

const Permission = require('../utils/permission');

/**
 * 辅助函数：处理内容中的换行符
 * @param {string} content - 原始内容
 * @returns {string} 处理后的内容
 */
function processContent(content) {
  // 处理content中的换行符，将字面量\n转换为实际换行
  return content ? content.replace(/\\n/g, '\n') : '';
}

/**
 * 命令配置
 */
const command = {
  name: 'prepend-block',
  description: '在 Siyuan Notes 中指定块前插入内容',
  usage: 'prepend-block --data <content> --parent-id <parentID> [--data-type <dataType>]',
  
  /**
   * 执行命令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 命令参数
   * @param {string} args.data - 块内容
   * @param {string} args.dataType - 数据类型（markdown/dom）
   * @param {string} args.parentId - 父块ID
   * @returns {Promise<Object>} 操作结果
   */
  execute: async (skill, args = {}) => {
    const { data, dataType = 'markdown', parentId } = args;
    
    // 参数验证
    if (!data) {
      return {
        success: false,
        error: '缺少必要参数',
        message: '必须提供 data 参数\n用法: siyuan prepend-block --data <content> --parent-id <parentId>\n示例: siyuan prepend-block --data "新内容" --parent-id 20260313203048-cjem96v'
      };
    }
    
    if (!parentId) {
      return {
        success: false,
        error: '缺少父块ID',
        message: '必须提供 parent-id 参数\n用法: siyuan prepend-block --data <content> --parent-id <parentId>'
      };
    }
    
    // 使用权限包装器
    const permissionHandler = Permission.createPermissionWrapper(async (skill, args, notebookId) => {
      try {
        // 处理内容中的换行符
        const processedData = processContent(data);
        
        // 构建请求参数
        const requestData = {
          dataType,
          data: processedData,
          parentID: parentId
        };
        
        // 调用 API
        console.log('请求参数:', JSON.stringify(requestData, null, 2));
        const result = await skill.connector.request('/api/block/prependBlock', requestData);
        console.log('API 响应:', JSON.stringify(result, null, 2));
        
        return {
          success: true,
          data: {
            operation: 'prepend',
            timestamp: Date.now(),
            notebookId
          },
          message: '块前插入成功'
        };
      } catch (error) {
        console.error('块前插入失败:', error);
        return {
          success: false,
          error: error.message,
          message: '块前插入失败'
        };
      }
    }, {
      type: 'parent',
      idParam: 'parentId',
      defaultNotebook: skill.config.defaultNotebook
    });
    
    return permissionHandler(skill, args);
  }
};

module.exports = command;
