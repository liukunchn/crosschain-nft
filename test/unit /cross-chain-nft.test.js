const { expect, assert } = require("chai");
const { ethers } = require("hardhat");
const helpers = require("@nomicfoundation/hardhat-network-helpers");

const foundMeFixture = deployments.createFixture(
    async ({deployments, getNamedAccounts, ethers}, options) => {
        await deployments.fixture("all");
        const {acc1, acc2} = await getNamedAccounts(); 
        
        const simulatorDp = await deployments.get("CCIPLocalSimulator");
        const simulator = await ethers.getContractAt("CCIPLocalSimulator",simulatorDp.address );
        

        const nftdp = await deployments.get("MYToken");
        const nft = await ethers.getContractAt("MYToken",nftdp.address );
        const wnftdp = await deployments.get("WrppedMYToken");
        const wnft = await ethers.getContractAt("WrppedMYToken",wnftdp.address );
        const lardp = await deployments.get("LockAndReleaseNFTPool");
        const lar = await ethers.getContractAt("LockAndReleaseNFTPool",lardp.address );
        const mabdp = await deployments.get("MintAndBurnNFTPool");
        const mab = await ethers.getContractAt("MintAndBurnNFTPool",mabdp.address );
        return {
            simulator,
            nft,
            wnft,
            lar,
            mab,
            acc1,
            acc2,
        };
    }
);

network.name != "hardhat"
? describe.skip
: describe("本地测试cross-chain-nft", function () {
    it("nft[0]能被成功铸造", async function () {
        const {simulator, nft, wnft, lar, mab, acc1, acc2} = await foundMeFixture();
        await nft.safeMint(acc1);
        expect(await nft.ownerOf(0)).to.equal(acc1);
    });
    it("锁定和发送，ntf[0]的持有人变成lar，wnft[0]被成功铸造", async function () {
        const {simulator, nft, wnft, lar, mab, acc1, acc2} = await foundMeFixture();
        await nft.safeMint(acc1);
        expect(await nft.ownerOf(0)).to.equal(acc1);
        
        // 先申请一些link代币
        await simulator.requestLinkFromFaucet(lar.getAddress(), ethers.parseEther("10"));
        // 获取chainSelector
        const simulatorConfig = await simulator.configuration();
        const chainSelector = simulatorConfig.chainSelector_;
        // 给lar授予nft[0]的权限
        await nft.approve(lar.getAddress(), 0)
        // 锁定和发送
        await lar.lockAndSendMessage(chainSelector, await mab.getAddress(), 0, acc2);
        expect(await nft.ownerOf(0)).to.equal(await lar.getAddress());
        expect(await wnft.ownerOf(0)).to.equal(acc2);
    });
    
    it("源链的pool锁定和发送，ntf[0]的持有人变成lar，wnft[0]被成功铸造", async function () {
        const {simulator, nft, wnft, lar, mab, acc1, acc2} = await foundMeFixture();
        await nft.safeMint(acc1);
        expect(await nft.ownerOf(0)).to.equal(acc1);
        
        // 先申请一些link代币
        await simulator.requestLinkFromFaucet(lar.getAddress(), ethers.parseEther("10"));
        // 获取chainSelector
        const simulatorConfig = await simulator.configuration();
        const chainSelector = simulatorConfig.chainSelector_;
        // 给lar授予nft[0]的权限
        await nft.approve(lar.getAddress(), 0)
        // 锁定和发送
        await lar.lockAndSendMessage(chainSelector, await mab.getAddress(), 0, acc2);
        expect(await nft.ownerOf(0)).to.equal(await lar.getAddress());
        expect(await wnft.ownerOf(0)).to.equal(acc2);
    });

    it("目标链的pool烧掉和发送，wntf的代币总量变为0，nft[0]的持有人变成acc1", async function () {
        const {simulator, nft, wnft, lar, mab, acc1, acc2} = await foundMeFixture();
        await nft.safeMint(acc1);
        expect(await nft.ownerOf(0)).to.equal(acc1);
        
        // 先申请一些link代币
        await simulator.requestLinkFromFaucet(lar.getAddress(), ethers.parseEther("10"));
        // 获取chainSelector
        const simulatorConfig = await simulator.configuration();
        const chainSelector = simulatorConfig.chainSelector_;
        // 给lar授予nft[0]的权限
        await nft.approve(await lar.getAddress(), 0)
        // 锁定和发送
        await lar.lockAndSendMessage(chainSelector, await mab.getAddress(), 0, acc2);
        expect(await nft.ownerOf(0)).to.equal(await lar.getAddress());
        expect(await wnft.ownerOf(0)).to.equal(acc2);

        // 先申请一些link代币
        await simulator.requestLinkFromFaucet(mab.getAddress(), ethers.parseEther("10"));
        // 获取chainSelector
        // 给lar授予nft[0]的权限
        await wnft.connect(await ethers.getSigner(acc2)).approve(await mab.getAddress(), 0)
        // 锁定和发送
        await mab.burnAndSendMessage(chainSelector, await lar.getAddress(), 0, acc1);
        expect(await wnft.totalSupply()).to.equal(0);
        expect(await nft.ownerOf(0)).to.equal(acc1);
    });
});