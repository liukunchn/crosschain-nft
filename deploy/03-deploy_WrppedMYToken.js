module.exports = async ({getNamedAccounts, deployments}) => {
    const {deploy} = deployments; // 用来部署合约
    const {acc1, acc2} = await getNamedAccounts(); // 获取账户
    // 部署
    await deploy('WrppedMYToken', {
      from: acc1, // 部署合约的账户
      args: [], // 参数
      log: true, // 打印日志
    });
  };
  module.exports.tags = ['dest', 'all'];