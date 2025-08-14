const { network } = require("hardhat");

module.exports = async ({getNamedAccounts, deployments}) => {
  if (network.name == "hardhat") {
    const {deploy} = deployments; // 用来部署合约
    const {acc1} = await getNamedAccounts(); // 获取账户
    await deploy('CCIPLocalSimulator', {
      from: acc1, // 部署合约的账户
      args: [], // 参数
      log: true, // 打印日志
    });
  } else {
    console.log("网络不是hardhat,跳过CCIPLocalSimulator部署...")
  }
  
};
module.exports.tags = ['all'];