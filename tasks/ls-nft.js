task("ls-nft", "查看nft").setAction(async () => {
    const nftdp = await deployments.get("MYToken");
    const nft = await ethers.getContractAt("MYToken",nftdp.address );
    const {acc1, acc2} = await getNamedAccounts(); 


    const totalSupply = await nft.totalSupply()
    console.log(`there are ${totalSupply} tokens under the collection`)
    for(let tokenId = 0; tokenId < totalSupply; tokenId++) {
        const owner = await nft.ownerOf(tokenId)
        console.log(`TokenId: ${tokenId}, Owner is ${owner}`)
    }
  });