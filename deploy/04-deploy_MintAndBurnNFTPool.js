module.exports = async ({getNamedAccounts, deployments}) => {
    // 准备
    const {deploy} = deployments; // 用来部署合约
    const {acc1, acc2} = await getNamedAccounts(); // 获取账户
    // 准备参数: address _router, address _link,  address _wrappedMytoken
    let _router;
    let _link;
    if (network.name == "hardhat") {
      const simulatorDeploment = await deployments.get("CCIPLocalSimulator");
      const simulator = await ethers.getContractAt("CCIPLocalSimulator",simulatorDeploment.address );
      const simulatorConfig = await simulator.configuration();
      _router = simulatorConfig.destinationRouter_;
      _link = simulatorConfig.linkToken_;
    } else {
      // 查找router和link地址：https://docs.chain.link/ccip/directory/testnet/chain/polygon-testnet-amoy
      _router = "0x9C32fCB86BF0f4a1A8921a9Fe46de3198bb884B2";
      _link = "0x0Fd9e8d3aF1aaee056EB9e802c3A762a667b1904";
    }
    const wmytokenDeploment = await deployments.get("WrppedMYToken");
    let _wrappedMytoken = wmytokenDeploment.address;
    // 部署
    await deploy('MintAndBurnNFTPool', {
      from: acc1, // 部署合约的账户
      args: [_router, _link, _wrappedMytoken], // 参数
      log: true, // 打印日志
    });
  };
  module.exports.tags = ['dest', 'all'];