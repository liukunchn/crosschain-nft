module.exports = async ({getNamedAccounts, deployments}) => {
    // 准备
    const {deploy} = deployments; // 用来部署合约
    const {acc1, acc2} = await getNamedAccounts(); // 获取账户
    // 准备参数: address _router, address _link,  address _mytoken
    let _router;
    let _link;
    if (network.name == "hardhat") {
      const simulatorDeploment = await deployments.get("CCIPLocalSimulator");
      const simulator = await ethers.getContractAt("CCIPLocalSimulator",simulatorDeploment.address );
      const simulatorConfig = await simulator.configuration();
      _router = simulatorConfig.sourceRouter_;
      _link = simulatorConfig.linkToken_;
    } else {
      // 查找router和link地址：https://docs.chain.link/ccip/directory/testnet/chain/ethereum-testnet-sepolia
      _router = "0x0BF3dE8c5D3e8A2B34D2BEeB17ABfCeBaf363A59";
      _link = "0x779877A7B0D9E8603169DdbD7836e478b4624789";
    }
    const mytokenDeploment = await deployments.get("MYToken");
    let _mytoken = mytokenDeploment.address;
    // 部署
    await deploy('LockAndReleaseNFTPool', {
      from: acc1, // 部署合约的账户
      args: [_router, _link, _mytoken], // 参数
      log: true, // 打印日志
    });
  };
  module.exports.tags = ['source', 'all'];