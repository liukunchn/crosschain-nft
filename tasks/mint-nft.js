task("mint-nft", "铸造nft").setAction(async () => {
    const nftdp = await deployments.get("MYToken");
    const nft = await ethers.getContractAt("MYToken",nftdp.address );
    const {acc1, acc2} = await getNamedAccounts(); 
    await nft.safeMint(acc1);
  });