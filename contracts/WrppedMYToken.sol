// SPDX-License-Identifier: MIT
// Compatible with OpenZeppelin Contracts ^5.0.0
pragma solidity ^0.8.28;

import {MYToken} from "./MYToken.sol";

contract WrppedMYToken is MYToken {
    // 修改owner为调用者
    constructor()
            MYToken()
    {}

    // 添加mint函数，但是是通过tokenId铸造的
    function mintWithID(address to, uint256 tokenId) 
            public 
    {
        _safeMint(to, tokenId);
    }
}