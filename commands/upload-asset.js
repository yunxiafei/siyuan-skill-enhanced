/**
 * 上传资产指令
 * 向 Siyuan Notes 上传资产文件
 */

/**
 * 指令配置
 */
const command = {
  name: 'upload-asset',
  description: '上传资产文件到指定目录',
  usage: 'upload-asset <assetsDirPath> [filePaths...]',

  /**
   * 执行指令
   * @param {SiyuanNotesSkill} skill - 技能实例
   * @param {Object} args - 指令参数
   * @param {string} args.assetsDirPath - 资产目录路径
   * @param {Array<string>} args.filePaths - 文件路径列表（可选）
   * @returns {Promise<Object>} 执行结果
   */
  async execute(skill, args = {}) {
    try {
      const { assetsDirPath, filePaths = [] } = args;

      if (!assetsDirPath) {
        return {
          success: false,
          error: '资产目录路径不能为空',
          message: '上传资产失败：资产目录路径不能为空'
        };
      }

      const response = await skill.fileManager.uploadAsset(assetsDirPath, filePaths);

      return {
        success: true,
        data: response,
        message: '资产上传成功'
      };
    } catch (error) {
      console.error('上传资产失败:', error);
      return {
        success: false,
        error: error.message,
        message: '上传资产失败'
      };
    }
  }
};

module.exports = command;
