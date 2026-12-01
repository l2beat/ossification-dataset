date | project | reported loss | candidate mechanism

> Web-research leads. Each row preserves its date, project, reported loss, and
> candidate mechanism. Promotion links the lead to cited primary evidence.

2026

DefiLlama hacks API (https://api.llama.fi/hacks, retrieved 2026-11-30): EVM entries dated 2026-09-20 to 2026-11-30 absent from the dataset and the other lists

2026-11-29 | POTS Money | $5.72m | DefiLlama: privileged governance account minted ~101bn IBS and sold into the IBS/USDT pair, likely excluded (privileged-key misuse or compromise), BSC, tx 0xb4afba99752a799184c642046d9a9ef950c27f5204790f477901b83550136cd6
2026-11-27 | Atoshi Bridge | $60.3k | DefiLlama: compromised deployer key upgraded the bridge router to a draining implementation, likely excluded (key compromise), Ethereum
2026-11-26 | SVT | $56.8k | DefiLlama: taxed sell burns SVT from the SVT/WBNB pair and syncs, BSC, tx 0x5874209ca88a6279a8f6251571f8645405032fc73ad8cb6f532506f0a3234f83
2026-11-24 | Biswap V3 | $51k | DefiLlama: BiswapPoolV3 burn() leaves phantom active liquidity when no tokens are returned, BSC, tx 0x13b8310513cc7ff91ad24a966f6ced99aa535d2aef8a231e38737401c8e7f78c
2026-11-22 | Endurance Bridge (Fusionist ACE) | $1.04m | DefiLlama/BlockSec: unbacked ACE minted with privileged mint authority, likely excluded (private-key compromise), BSC, tx 0x7b4c45460585f3b50e7f17fcf7b65e5ef5fa74980d9fd116eb0460c6a57cf14b
2026-11-21 | Krystal | $310k | DefiLlama: compromised internal service re-routed automated orders through a malicious contract, likely excluded (offchain compromise), Ethereum
2026-11-19 | Fluidkey | $1.6m | DefiLlama: database breach drained stealth-address wallets, likely excluded (offchain), Ethereum, Base, BSC, Polygon, Optimism, Arbitrum
2026-11-19 | The Moats | $600k | DefiLlama: hosting compromise leaked automated-rewards admin keys, likely excluded (key compromise), Avalanche, Robinhood Chain
2026-11-18 | K3 Capital sBOLD | $3.43m | DefiLlama: sBOLD swap() checks only the BOLD balance rise, so an arbitrary 1inch executor inflates share price, Ethereum, tx 0xaa3c7f00c5e449abb4d871b3fdad91e44d6a61c7d83c36eff23faf783d4e84cf (one of ~34)
2026-11-18 | Gonka AI bridge | $1.05m | DefiLlama: permissionless submitGroupKey accepted a new epoch BLS key signed by the previous group after reported offchain DKG manipulation, likely excluded (offchain key ceremony; funds returned 11-19), Ethereum, tx 0xa6b23e579b004e47657fd8f963a1f5732c5063a7d6eb7f9d7b185cd05d487178; withdraw 0x37ac0f3d9b8ed415fa025f04fe61a6305f3569636c5b32e226800106f8d8e492
2026-11-18 | RNT Lend (Reental) | $954.7k | DefiLlama: privileged admin upgraded aToken proxies to malicious implementations, likely excluded (admin key), Polygon
2026-11-18 | Peapods Finance | unquantified | DefiLlama: compromised deployer key granted L2 PEAS mint rights, likely excluded (key compromise), unnamed L2 and Ethereum
2026-11-18 | LUKSO Universal Profile recovery | $496k | DefiLlama: backend recovery service added attacker controller keys to ~300 profiles, likely excluded (offchain), LUKSO
2026-11-17 | B18 TimeBank | $404.5k | DefiLlama: withdrawLevelReward paid 404,540 USDC against authorised-signer vouchers for 790,000 B18; eth_call shows the onchain signature check is bound to user and amount, likely excluded (signer or backend issuance), Base, tx 0x4b3061fef8f16796f632e3563bc034809eed74c1a6e46bd6481ea99e30db4966
2026-11-17 | Hegic | $1.0m | DefiLlama: offchain pricing module mispriced ETH puts, likely excluded (offchain), Arbitrum
2026-11-16 | MORE Markets | $308k | DefiLlama: Aave v3 fork e-mode exit inside nested flash loan evades the health-factor check (ankrFLOW/WFLOW), Flow EVM, tx 0xdf9e3ed4858103569f684166d9833e1980b6ba96334c9a8ec172b4e2aa1d15d8
2026-11-15 | Chain Games | $20k | DefiLlama: ValidatorShare restake() pays accrued rewards to shares received by transfer with initialRewardPerShare 0, Polygon, tx 0x3705970a2eb947041640522d36d34822fc6a0eed3d0a9f05fff986da273019b4
2026-11-12 | Pennysia | $5.1k | DefiLlama: Settlement.executeSwap arbitrary external call spends users' standing approvals, Ethereum, tx 0x2716c50e450272240f68f2827bcb4a336c2ac520951e0e530154566c295b732d
2026-11-12 | Edel Finance | $300k | DefiLlama: ~$300k EDEL stolen and sold, chain and mechanism undisclosed, unresolved
2026-11-10 | Arcus Perps | $2.23m | DefiLlama/CertiK: signed-64-bit underflow in the offchain engine's subaccount transfer; rootchain BridgeVault only paid validator-approved withdrawals, likely excluded (offchain), Robinhood Chain, tx 0x285333d00a4b553dbc6a325269e4c6fa901c9f3d7cc8cdde4c20f17ac01c4aa0
2026-11-10 | Curve CowSwapBurner | $38.2k | DefiLlama/Curve disclosure: isValidSignature ignored the order hash, so 138 forged CoW orders spent burner fee tokens, Ethereum, tx 0x1b4c0fe616a35217ad177169eab7e2331a0c27632d8cdd61e689db8a923100e1 (first) .. 0x868dba0d821b76b6d6e7746f6479d82c049439c6e87bff9be80fd62b50b87fba (last)
2026-11-09 | Ankr Bridge | $304.5k | DefiLlama/SlowMist: five forged withdrawal receipts reusing one redeemed Optimism deposit, carrying valid trusted-signer signatures, signer versus contract cause unresolved, Ethereum, tx 0x7310af5d53e08259915bc3547daf343d188b9c36db8dd6b3ff3b5e70565e88df
2026-11-08 | ACryptoS | $665.4k | DefiLlama: depositMulti() accepted a short amounts[] array, valuing deposit and holdings in token0 only, 77 vaults, Arbitrum, BSC, Polygon, Base, Optimism, tx 0xbea5c949d5e5eaa4a8e2fff20da77ecebdba8c88c486620d921b542d48f2f0a6 (Arbitrum)
2026-11-04 | TENDRIL | $555k | DefiLlama: taxed sell triggers controller sellToken() that burns the pair's TENDRIL reserve with no guard, BSC, tx 0xfdff4fba4327821c204af07944076ecaaee163a994398fdf4063d08712e40059
2026-11-01 | Premia V3 | $437k | DefiLlama: UnderwriterVault accepts an attacker-deployed pool for its market and is forced to underwrite it, Arbitrum, tx 0x64602cbbeba5d3c7a5e2cff4f98cc118886fc6051c56fa50458abec2c90441ac
2026-11-01 | Sovryn Dex | $538.7k | DefiLlama/Sovryn: XUSD/WRBTC converter fee path did not verify actual token receipt, Rootstock, tx 0x20c7d741b844a08d5d5190b49ad2651f29a0eca5f7dad6d1b4dc9228a009762f
2026-10-31 | Sovryn Lend | $914k | DefiLlama/Sovryn: lending and margin contracts accepted a malicious route's reported swap output without verifying receipt, Rootstock, tx 0xf6c947194ef8b73bfa4cf1e8ec72dab47ed719e9d1ffb1f28269f0a84c80819b, 0xbde182addcb9cd4afdf834e88763f64c72c311518e4fe34ebd175e15d98203cb
2026-10-31 | b14g | about $1.47m (97.0m CORE; 68.1m recovered by hard fork) | DefiLlama/Bitquery: zero-amount withdrawal passed b14g's amount<=stake check and Core staking treated 0 as withdraw-all, CORE, tx 0xe1947f325e1f0bc22290ea97dc5b2ce44827fbb56e1cc40abaeda1d2ed04f62c
2026-10-31 | Troves | $667k | DefiLlama: replaced rebalancer kept vault permissions, likely excluded (Starknet, non-EVM)
2026-10-29 | Polymarket International | $2.7m | DefiLlama: supply-chain attack, likely excluded (offchain), Polygon
2026-10-28 | zkLink Nova bridge | $783.1k | DefiLlama: L1 Arbitrator's transient finalizeMessageHash is never cleared and the relayer is public, so a claim is redirected to EthereumGateway.sendMessage, Ethereum, tx 0x4f3c23e75b9134e8cae5a462550daad42fbbc19242567fcc34c0a035e297462c
2026-10-28 | Hifi Finance | about $1m at risk | DefiLlama: malicious governance proposal 21 queued but not executed, likely excluded (no loss; governance), Ethereum
2026-10-27 | Fence Finance / Valinor TranchePool | $1.01m | DefiLlama: daily settlement credits scheduled principal as repaid, restoring draw() capacity for a permissionless self-borrower, Avalanche, tx 0x3f6b23292a2e9c2956c7ac56d0b1f79b0271b49edec2156d2675ddf1de058c77 (setup 0x19ab145e7f771549ca2f1da4b1768d7f728834015b2480ddb5be19c9769899fd)
2026-10-27 | Predict.fun | $400k | DefiLlama: frontend or key compromise, likely excluded (offchain), BSC
2026-10-26 | Myriad Markets | $0 refunded | DefiLlama: leaked market-management key forced wrong resolutions, likely excluded (key compromise), BSC
2026-10-25 | Yapeswap | $21.9k | DefiLlama: WorkersUnion zero quorum let a dust holder move feeToSetter, then a malicious registry and rebalance() shipped pair reserves out; borderline governance capture, Ethereum, tx 0x4c741568cc12b23b382db409b0a38a4cfb6c708904f0c2ce7bad2e4fa7179e1e (proposal execution 0x4527ca2d464aba06c96844a4842d3a79b49771c1964cd1333153a9a4c8dd8a39)
2026-10-24 | X100 Senate | $4.75m | DefiLlama: Senate has no vote snapshot or timelock, so flash-loaned X seized 2 of 3 seats and executed a treasury swap in one tx, Ethereum, tx 0x38c60844f1923d53fdce7d99e9bc2a2d8c73a08e793341dfbb479f8cc74d81d0
2026-10-22 | WAX Multi-Chain Bridge | $90.5k | DefiLlama: negative max_fee in the WAX eth.token::withdraw action triggered real EVM payouts, likely excluded (non-EVM root cause), WAX, Solana, Ethereum
2026-10-21 | Swell operational keys | unquantified (2,513 ETH at risk) | DefiLlama: ~30 operational keys compromised, likely excluded (key compromise), Ethereum, Arbitrum, Base
2026-10-19 | Vara Bridge | $12.8k | DefiLlama: Ethereum MessageQueue accepted merkle roots for future Vara blocks; verifier bug versus key unresolved, Ethereum, tx 0x946b10c9a5b330dbe7baa822b1c31640428e6aa7305bd6572a123e92e8e615a6 (root submission 0xe80324eb3aaf2c955e83059d7bc1092eac255fe83cfcfc727a09fca24d095962)
2026-10-18 | AlpsCon AI Trade Hub | $152.8k | DefiLlama: onlyVerified whitelist trusted the public Hardhat account 0xf39f…2266 (EIP-7702 delegated) and the migrated hub over-paid profitPerShare, BSC, tx 0x824b83f94bdc2e69b81f1cb2dfdf9d4aeed066114e3de29e3af59bd2d9355fc2
2026-10-14 | UNCX Smart Token Vesting V2 | $807k (multi-chain) | DefiLlama/BlockSec: pooled VestingManager release() and cancel() double-debit shares, Ethereum, BSC, Base, Robinhood Chain, tx 0x352065378c4a41b77e5b6a1e5b5616cd2886c3e1a2c87ed3db8e5ddddc23823d (Ethereum), 0xbd1b49a2be35f3a0826a76289536d6474c96266a62cbe9f81d083feb2352d9c5 (BSC)
2026-10-14 | UNCX Smart Token Vesting (Robinhood Chain deployment) | unquantified (part of UNCX-reported $807,609) | review of eip155:1:0x352065378c4a41b77e5b6a1e5b5616cd2886c3e1a2c87ed3db8e5ddddc23823d: Robinhood Chain (4663) VestingManager 0xb31eaefa runs an older source revision with a different 26,672-byte runtime, so it is a separate code artifact; release()/cancel() double-debit legs 0xb727d31c... (17:10:46Z), 0x27d5137b... and 0xe9af42ef... (19:39:23Z); disposal proceeds unvalued (no DefiLlama coverage), Robinhood Chain
2026-10-13 | Gamdom | $4.21m | DefiLlama: hot-wallet keys leaked through infrastructure, likely excluded (key compromise), multi-chain
2026-10-09 | EtherVista | $18.6k | DefiLlama: uint112 reserve product wraps in the pair's K check, but swap() only accepts factory.router(), which the routerSetter had pointed at the attacker contract 9 blocks earlier; possible privileged action, Ethereum, tx 0xb2c7332d9e1be6a86d9d37083aa4cc0d94b60eb95cc9b29494555a3c09764930 (setRouter 0xc97ad886a4cbd022edc33deaa44656d66814fe3df1142d03802c96ce7632cc7a)
2026-10-09 | BitBay StableVault | $14.8k | DefiLlama: UsdcDaiV4Vault liquidity==0 withdraw branch pays the whole balance after a permissionless reposition, Polygon, tx 0x5b795dc5c5e1665b712c7ccf478c1d8c59a162d698f4e0bfb40bd303e04a7ff2
2026-10-07 | Locus Finance | $18k (8,011 USDC.e traced) | DefiLlama: vault accepted forged Stargate strategy reports sent through a public bridge() helper; mechanism inferred from onchain events only, Arbitrum, tx 0xf8e6a0c26ede17e671ce97e9d4de28ae433a9b0af460e4f04e7831e643829500
2026-10-06 | MakerDAO ETH-A flip-keeper proxy | $538k | DefiLlama: dormant keeper proxy's drain selector lacks ds-auth, so anyone could deal its four 2020 auctions and exit 200 WETH, Ethereum, tx 0xbb6940f7c2a1e68cafbae7bb9b94d09af9af06ec3a114f6996f2cab993f3a88c
2026-10-06 | Set Protocol RebalancingSetTokenV3 | $21.9k (Olympix: $50k incl. second vault) | DefiLlama: permissionless actualizeFee() divCeil rounds unitShares up with zero fee, Ethereum, tx 0xaca5f83ff3a206209f3d213c33d04e6febe345f6ad52ef476bd1c0ee1505ba65; ETHMACOAPY vault 0xb54c77dae4c5ff8664779bacfb56d75242f39005b0b7778109d2f9033b9e8fc2, 0x1dc6b9f18c362192397e8483088f7957622a9323fd93ed2a22073bf309c8e08a
2026-10-02 | GoldPesa | $114.9k | DefiLlama: GPX V4 hook burns and takes protocol liquidity inside the caller's open unlock without checking deltas are settled, Base, tx 0x5c1febd5047c2a15c37988b6abd5c8b984236dddf6fd24eed96b0f43951ad2c9
2026-10-01 | NEAR Intents | $3.8m | DefiLlama/BlockSec: NEAR intents contract refund and callback-panic flaw produced unbacked balances withdrawn via HOT MPC signatures from the BSC vault, likely excluded (non-EVM root cause), BSC, tx 0x16ddfa695b9525662b8e57c35723f44af89b4e7fc2dedc3634f730caf8b90c02
2026-10-01 | FlashLoopAdapter (Aave V3 loop Safe module) | $305k | DefiLlama: module authenticates its caller by asking it whether the module is enabled, then makes an unconstrained router call, Ethereum, tx 0x75328f916b1a0878724d364da5eb12b255160b894cb36c63ed5d718efc616fc4
2026-09-30 | SKYDAO | $183.5k | DefiLlama: sell-path controller burns the pair's SKYDAO and syncs before crediting the sell, BSC, tx 0x8e3016674ea8e5d2ad3af422ae5328f5a1f448e6b5a93d5d773e358bd2e440eb
2026-09-27 | Fake GIWA Bridge (BlockSec: DYORSwap) | $2.08m | DefiLlama: impersonation scam with a fake chain and bridge, likely excluded (social engineering), Ethereum, tx 0x15146622a9b0f539670b527c488f9f4d789f77241202b852f16ce4d9c63e0c9a
2026-09-25 | Demex bridge (Carbon) | $191.9k | DefiLlama/Demex post-mortem: Carbon bridge module trusted a token-deployment report relayed by the EVM contract system, registering nLEND against WETH/WBNB; mixed EVM/Cosmos trust gap, Ethereum, BSC, tx 0xa6d7cf63c4bac8902b3006f8395b3cc2b43e87a64529742509952675e18ed3b6 (WETH drain; report 0x08781cd73126e1fc042483ebbc3b37b8532c38ae10f11a6989d6c763bbb0e5a1)
2026-09-24 | Bitget | $387m | DefiLlama/BlockSec: zero-day in a third-party security product enabled forged withdrawal commands, likely excluded (CEX, offchain), Ethereum and others
2026-09-24 | Duelbits | $7.0m | DefiLlama: hot-wallet key compromise, likely excluded, Ethereum, BSC
2026-09-20 | BV-7X | unquantified | DefiLlama: phishing approvals on team wallets, likely excluded (social engineering), Robinhood Chain

SlowMist Hacked (https://hacked.slowmist.io, pages 1-7, retrieved 2026-11-30): EVM incidents absent from DefiLlama and the dataset

2026-11-21 | Aramid bridge | $8.5k | SlowMist: claim() signatures do not cover the proof tuple used by the duplicate-claim key, so one signed transfer was replayed 16 times, Base, tx 0x08f1a363ad7611801860c8b06638de4322c85970faf0a4b3cbd38fd2328d618b
2026-11-21 | Cyber Bridge | $1.1m | SlowMist: 5.213m CYBER unexpectedly minted on Solana then released from the Ethereum lockbox, likely excluded (Solana-side mint, cause unknown), Solana, Ethereum
2026-11-13 | Pool Party | $215k | SlowMist: snapshot contracts let the attacker rewrite its recorded position, then withdraw whole pools after a 10 USDC deposit, 15 pools, Arbitrum, Base; tx not found
2026-11-05 | FLOKI Trading Bot | unquantified | SlowMist: Telegram trading-bot wallets exploited, likely excluded (offchain bot), BSC
2026-11-03 | InsurancePool/CoreVault | $112.3k | SlowMist/TenArmor: flash-loan pool-price manipulation inflated a CoreVault redemption about 33x against InsurancePool, BSC, tx 0x072a10a579e2a8afa26a681205a2aaaa38f74bcb9d1064b12bd9e9ebe2c598b3
2026-10-27 | Diamante DIAM | unquantified | SlowMist: stolen company keys minted 161m DIAM, likely excluded (key compromise), BSC
2026-10-26 | Unnamed Safe (Avalanche) approval squat | $7.45m | SlowMist/Defimon: 2-of-7 Safe kept unlimited approvals (set 2026-03-07, tx 0x6952f80bbbcad4368b020bcda600965cf0a520a8694db431b6b1521842d3829e) to an undeployed CreateCall-derived address that anyone could occupy, Avalanche, tx 0xf88a7960a07832e1bf5be64edbd12a9e615b4f63959a4b87a147f0c63c007ed5 (MEV drain; attacker's 0xf1f87d370290afe269ae8eb30fe8e5e4694ad153914a2de6d980641f4a331289 reverted)
2026-10-21 | NEM (NemTokenV2) | $821.9k | SlowMist/BlockSec/Phalcon: transfers into the pair counted as sell volume, and public flushLpSellRecycle() burned pair NEM and synced over 42 skim loops, BSC, tx 0xfb093c96c0094cbcca10801f97ed2e5ed3d96550ce64b544df5a349545723f91
2026-10-20 | Slice FundsModule | $41k | SlowMist: permissionless entry credits a caller-supplied source's reported amount without checking the balance rose, Base, tx 0x02b039a6345348d984e4a0b70dd233127772206e61ce82c390c4709c0b8d790a
2026-10-19 | Argent-style smart wallet | $59.8k | SlowMist: execution module never consumes nonces or records signed hashes and its deadline overflows, so 2020/2021 owner+guardian signatures were replayed, Ethereum, tx 0xbfed8d33561ed5f9cbd0f4e62a5bbd20187a64f3e22180148dcb58ed6ebaa795, 0xa0ee8f914205a948c79eca039b7d8265537eb220472c9be1455d3321f1bd571b
2026-10-10 | Papertrade | $1.28m | SlowMist: Hyperliquid perp price moved against permissive open-interest limits on Papertrade's synthetic perps, likely excluded (market manipulation), HyperEVM
2026-10-08 | X7 Finance X7Pioneer | $16.5k | SlowMist: claimRewards() re-counts the same unaccounted ETH delta when called with an empty tokenIds array, Ethereum, tx 0xc98056d6ab55ef898189da5fa1fb08b968cb84ca99528d171f8240836b21766d
2026-10-07 | 79th Vault (79AU) | $12.5m | SlowMist: compromised operator key used OPERATOR_ROLE to move 79AU out of the pair, likely excluded (key compromise; ~15,000 BNB recovered), BSC
2026-10-03 | MALT | $13.4k | SlowMist/Olympix: below-peg recovery injects treasury DAI inside swap() before the invariant check, Polygon, tx 0x915eccb5791508aa89a0a3f1385b26346b127ebb648b046e4cb558474ce8445b
2026-09-30 | MUSystem | $36.9k | SlowMist: first-deposit bonus is refunded and also credited as withdrawable, Ethereum, tx 0xfe28118e48c64b275b587c90da472fc13b8c3dbed9d3cded1e18c1e7a7fc0392
2026-09-30 | MCN Labs (LPBonus) | $92.6k | SlowMist: reward accrual and LP withdrawal read inconsistent reserves, so a manipulated MSN reserve inflates an LP reward claim, BSC, tx 0xecac1563bbb76fb8fefb4a7da4592260a8c1ddde21d7da62b78a9e3769808e6b

BlockSec weekly posts (https://blocksec.com/blog/web3-security-bitget-near-intents-exploits, https://blocksec.com/blog/web3-security-autheo-uncx-exploits) and incident API (POST https://blocksec.com/api/v1/attack/events), retrieved 2026-11-30: EVM incidents absent from the other lists

2026-10-12 | Autheo Network | $1.76m | BlockSec: private key compromise, likely excluded, Base, tx 0x9d2a604246abdd8b8a847049f114a670218d307a3160d37a0c4e567edde73fcb
2026-10-04 | Unnamed Aave-Base wstETH vault | $6.0m | BlockSec: Safe owner (3-of-7, three genuine ECDSA signatures) whitelisted an attacker contract that could pull the vault's aBaswstETH with no collateral, likely excluded (signer compromise or collusion), Base, tx 0x557bfd0e8530fd3e089748ccaabaa7837877f7578b13a377008474f2e367ee8c (whitelist 0xed265fc80e4abe42d72d6bfd1623c89dd2d12f544d53d4ca2c9c3d0fefbf2810)

DeFiHackLabs (https://github.com/SunWeb3Sec/DeFiHackLabs @ 3fc50d028dd340f4664348cfb238b59dd97e9217, retrieved 2026-11-30): PoCs whose incidents are absent from the lists above

2026-11-11 | Unifund | about 4.99 WETH | DeFiHackLabs: group swap books a cyclic WETH path's input and output legs as separate deltas, crediting a phantom WETH gain, Ethereum, tx 0x5f1e276e99e63289dd4932ad18a96d7642cbdc92241652ee175271b3e63027a0 (one of five)
2026-11-09 | GDC (second incident) | $34.6k | DeFiHackLabs: sell-path onSellRewards pays EIP-7702 referral accounts mid-sell, before the reserve-floor burn, BSC, tx 0x1427d8e6f543710413886a1624e08f0b1cff8e62e9aa3e00eb04a61b86c30872
2026-10-17 | TIPMine | about 667 SOL (BEP-20) | DeFiHackLabs: permissionless mine() burns and distributes 2% of TIP straight out of the TIP/SOL pair and force-syncs, BSC, tx 0xa7b879b5d4252fa5b518db1f81be8a5cc670c5b978c7626fa287c0a1f37895a3
2026-10-17 | BiFi | $165.6k | DeFiHackLabs: idle USDT market charges the whole 264,059-block gap of interest on every same-block action at attacker-set utilisation, Ethereum, tx 0x15b47e2c0daf723dec64c75b435079d3a1f8a6058b21b9a64dda4844e877a034 (front-run profit 0x756c68055af7a0630aa0b56891ba4de14c56c39cbebe99e47eeb4728f4d6ad14)
2026-10-15 | KolanHook | 1.28 ETH | DeFiHackLabs: ungated accept() on expired buy-windows settles at the manipulable V4 spot price, Ethereum, tx 0x7b131926e6f06491ae1aead3e419b208c8aa70ed7898e8c5a33d9f52e40915a9
2026-09-30 | PositionManager (USDT/BTCB vault) | $32.1k | DeFiHackLabs: deposit values existing USDT at PancakeSwap V3 spot, so a crashed spot mints inflated shares, BSC, tx 0x8725c094ae697f4df653f372dd01b627815ed46dbff2d75a75c5c83a15163da3
2026-09-23 | PancakeV3SwapHelper | about $1.3k (1.65 BNB) | DeFiHackLabs: signed swap-delta accounting error in the helper, BSC, tx 0x70bc4ff8439f74d26d454a53e9a135ac3659a958aa3462218d0db7ed55cf5104
2026-09-21 | The Red Village (TRV) | $80.7k | DeFiHackLabs: ungated PolygonTRVRouter.forwardRequest relayed upgradeTo on the SeasonService UUPS proxy, which then pulled players' approved WETH, Polygon, tx 0x3730141adea0cd5a64824c0a541c4405256b4054ac54d8c1de65fe6ba210dd35

ACryptoS post-mortem (https://docs.acryptos.com/post-mortem-univ3-family-vault-exploit-2026-11-08, retrieved 2026-11-30) with onchain vault enumeration: same-campaign depositMulti short-array legs on vault families whose implementations differ in executable code from the UniswapV3 template recorded in incidents/42161/0x89b3eb960977a3d1b396a0f75e7efb2e5b151adc20c4d15ef4f5ce6be91fd220.json

2026-11-08 | ACryptoS SushiswapV3 vaults (Arbitrum) | about $5.9k | onchain enumeration: depositMulti() accepts a one-element amounts[] and values deposit and holdings in token0 only, 5 of 6 vaults behind beacon 0xc0148f72169b8b1e4b8e99848ac6a08c8be0f02d (implementation 0xbf0febc00e6d54d22860a94d23775a07591c3ee2, activated 2024-09-06), Arbitrum, tx 0xb8c4d260e092c9c604828ec27747e5a891d5dfb6d7056d782d1a3dc0af6de0f5 (first)
2026-11-08 | ACryptoS SushiswapV3 vaults (Base) | about $5.0k | onchain enumeration: same short amounts[] defect, 3 of 4 vaults behind beacon 0x0abf9e4dcf80198d022ed795e1ea09fee235801e (implementation 0x48e5f14dbab1d7202ac5f1d2e0d393a61e65dfbf, an older source build), including the 2026-11-09 DAI/USDbC-500 withdrawals before the share burn 0x6f2aee72e13f823f43cd554832270c8b218960522ff2a2f11d6d7693db8a1941, Base, tx 0x9727a8cc20242a589b7b8d4672783df6b85f0a6d6ae7e9c2b49fd66b8899a55e (first)
2026-11-08 | ACryptoS PancakeSwap vaults (BSC) | unquantified (post-mortem BSC total $190.8k includes $131.9k of UniswapV3 legs already recorded) | onchain enumeration: same short amounts[] defect, 6 of 14 vaults behind beacon 0xeb7e2dcc30c065fcd7ac4e1f0e050d7fd3ee25ba (implementation 0x89952a6db64d0c731b8e0b7545a0709d2a912539, activated 2024-12-05); vault token flows also pass through a staking contract, so per-token depletion still needs separating, BSC, tx 0x6d611da6ff29f6535b589f73a900b703f4df5699354da8345dbf2bb70a78be93 (first)
2026-11-08 | ACryptoS Biswap vault (BSC) | about $7.2k | onchain enumeration: same short amounts[] defect, ETH/wBETH-800 vault 0x5122a7fed5f8bb981c05f70b40c5eb46fa9500e5 behind beacon 0x97affdca8d2d90c4c6ed6eedb3fe1ed97507eb3e (implementation 0x26f4e9f1cc37cd70f4962e7e1dea2cb6498a2e70, activated 2025-07-24), BSC, tx 0x005714336049a3cd40364f72f527028f65fdb0511849f4c45cda76789549641c

Press reports (The Block https://www.theblock.co/news/defi/2026-09-13-symbiosis-says-it-recovered-15-btc-after-bitcoin-bridge-exploit-offers-attacker-20-bounty-414568, CoinCentral https://coincentral.com/symbiosis-bitcoin-bridge-exploit-minted-billions-in-fake-sybtc-hacker-walks-away-with-336k, retrieved 2026-11-30): EVM incidents dated before 2026-09-20 absent from the other lists

2026-09-11 | Symbiosis BridgeV2 syBTC | $336k realised (about 4.39 WBTC; 15 BTC reportedly recovered) | press/Blockaid: BridgeV2 on BNB Chain minted about 2^62 raw syBTC from an incorrect cross-chain message; code flaw versus relayer/MPC-signed message unresolved, BSC, Ethereum

DefiLlama hacks API (https://api.llama.fi/hacks, retrieved 2026-09-28): EVM entries from 2025-2026 absent from the other lists

2026-08-30 | Tectonic | $124.47m | DefiLlama: donation attack (token and share accounting), Cronos
2026-08-28 | Virtue | $894.5k | DefiLlama: oracle misconfiguration, IOTA EVM
2026-08-19 | BounceBit | $3.0m | DefiLlama: improper access control, BounceBit chain
2026-07-17 | FlyCow | $65.3k | DefiLlama: incorrect share accounting, BSC
2026-06-20 | JaredFromSubway MEV bot | $7.5m | DefiLlama: MEV bot drained (market manipulation), Ethereum
2026-06-01 | Gnosis Pay | $1.5m | DefiLlama: signature verification flaw, Gnosis Chain
2026-05-30 | AFI Protocol | $480k | DefiLlama: protocol logic, unknown technique, Ethereum
2026-05-12 | BoostHook | $187k | DefiLlama: spot price manipulation, Ethereum; BlockSec tx 0xb45cc4d9c13c2c24b4bbf71db9e6f52ed24d174ad23ed2622a290289cebd3811
2026-05-12 | IEXCBP | $97k | DefiLlama: spot price manipulation, BSC
2026-03-26 | TUR Staking | $133k | DefiLlama: spot price manipulation, BSC; BlockSec tx 0x96c9ce3c527681bf0da18511d142efb5769ad8dac1d9d659a6b70a697381e348
2026-03-22 | Cyrus Finance | $5.0m | DefiLlama: spot price manipulation, BSC
2026-02-26 | Ploutos Money | $390k | DefiLlama: oracle misconfiguration, Ethereum; BlockSec tx 0xa17dc37e1b65c65d20042212fb834974f7faaa961442e3fc05393778705f8474
2026-02-19 | Velar Perps | $401k | DefiLlama: predictable oracle update, Mezo
2026-01-27 | PGNLZ | $100k | DefiLlama: incorrect share accounting, BSC; BlockSec tx 0xc7270212846136f3d103d1802a30cdaa6f8f280c4bce02240e99806101e08121
2026-01-13 | YO Protocol | $3.6m | DefiLlama: missing slippage check, Ethereum
2025-12-28 | MSCST | $129.9k | DefiLlama: improper access control, BSC
2025-12-26 | FilDA | $166.8k | DefiLlama: spot price manipulation, Elastos
2025-11-20 | Dexmax AI | $130k | DefiLlama: token approval abuse, Ethereum
2025-10-09 | Astera.fi | $573k | DefiLlama: incorrect share accounting, Linea
2025-09-18 | New Gold Protocol | $1.9m | DefiLlama: spot price manipulation, BSC
2025-07-02 | Future Protocol | $4.6m | DefiLlama: incorrect share accounting, BSC
2025-05-26 | Dexodus Finance | $300k | DefiLlama: stale oracle price, Base
2025-04-01 | UPCX | $70m | DefiLlama: proxy upgrade hijack (access control), Ethereum
2025-03-27 | Vicuna Lending | $700k | DefiLlama: spot price manipulation, Sonic
2025-03-16 | WebKeyDAO | $73k | DefiLlama: improper access control, BSC

SlowMist Hacked (https://hacked.slowmist.io, pages 1-25, retrieved 2026-09-28): EVM contract incidents absent from the other lists

2026-09-24 | Limit Break Payment Processor V2 | $2.8m | SlowMist: Payment Processor V2 bug let stale Magic Eden marketplace approvals settle zero-price NFT sales, Ethereum and ApeChain
2026-09-24 | Meter Passport bridge | about $2.3m unbacked | SlowMist/Blockaid: unbacked wrapped MTRG minted through the Meter Passport bridge on BNB Chain and partly sold on PancakeSwap
2026-09-21 | RWC Token | $109,460.85 | SlowMist: unprotected burn destroyed RWC held by the PancakeSwap RWC/USDT pair, BSC
2026-09-14 | Long Bridge | $118k | SlowMist: custodial bridge keeper released 46.79 WETH from its Robinhood Chain vault after a third-party RPC reported fabricated withdrawal events
2026-09-09 | Amnext | $116.1k | SlowMist: old no-loss prize-pool protocol; attacker mass-minted Ticket AMC and drained about 154.02 WBNB, BSC
2026-08-26 | FH Token | $20k | SlowMist: FH token _transfer/isSell logic flaw drained the FH/USDT PancakeSwap pair, BSC
2026-04-15 | LootBot AI | $9.6k | SlowMist: xLoot NFT staking redeem() accepted duplicate token IDs
2026-03-14 | Goose Finance | $8,435 | SlowMist: StrategyGooseEgg share-accounting loop in an old BSC yield farm; BlockSec tx 0x86efdf5b45ee833e696be15bddf0b60f6c449f73a45e39edd4838d9ece316223

BlockSec weekly roundups (https://blocksec.com/blog/weekly-web3-security-incident-roundup-*, retrieved 2026-09-28): EVM incidents absent from the other lists

2026-04-11 | XBIT | $53k | BlockSec weekly roundup: initialization-dependent access check failed open, BNB Chain, tx 0xbc877fc865082eebd622ea55133df369649667518b84feea7c1d150d4df1b694
2026-04-07 | HB Token | $193k | BlockSec weekly roundup: flawed reward settlement enabled direct AMM reserve manipulation, BNB Chain, tx 0x19671f5781acc3f5e3a869491a880aa9ee894911f4898a43254fa942d71594ed
2026-04-03 | Unknown EIP-7702 delegate (pancakeV3SwapCallback) | $17.2k | BlockSec weekly roundup: missing access control in delegated code's pancakeV3SwapCallback, BNB Chain, tx 0x5b2cef3d601b84d91f653a07dd36ff9895e4f698a625a36d0049a7948d7e4261
2026-03-31 | i6Token | $273.8k | BlockSec weekly roundup: spot-price-impacting deposit and TWAP-settled withdrawal in one transaction, BNB Chain, tx 0xc1b9a237a00b53a595e1e2d0d93841154ddcdf9aa217be8f395449b8e4ab2f16
2026-03-30 | WDGG Token | $40k | BlockSec weekly roundup: missing access control in burnFrom, BNB Chain, tx 0x2da59a05359c07bb640075ce99416846f6f26f9fb594dedaab9e1662de750bd1
2026-03-25 | MYX Network | $3.6k | BlockSec weekly roundup: flawed dividend accounting in transfer logic, Ethereum, tx 0x843c9ea7edf09ea234d99de189c6a6ba9b79d958bbbbdbc56fd477028ea55b90
2026-03-23 | Unknown distribution contract (integer overflow) | $97k | BlockSec weekly roundup: integer overflow in distribution logic, Ethereum, tx 0x73bd1384e7b628a29542239be4bc96af0871f7aa22d410c0b38d62367630b053
2026-03-23 | Unknown liquidity contract (reentrancy) | $11k | BlockSec weekly roundup: reentrancy in a liquidity function, Ethereum, tx 0x1382e898ae7582d184903b504aa43191a5d240851d5477a7464a29e262fad993
2026-03-19 | ShiMama | $35k | BlockSec weekly roundup: missing access control on executePairBurn, BNB Chain, tx 0x13959bc1ea4ba372a0dae00ee8569b26190c2477cb137a130a25001f3c20e001
2026-03-18 | Keom | $35k | BlockSec weekly roundup: redemption did not recompute the withdrawal amount after capping shares, Polygon zkEVM, tx 0x4ccde7fc6b240397228c1a740d15a149d2062ae0c11336ff81ad394603d9dfd8
2026-03-17 | dTRINITY empty market | $257k | BlockSec weekly roundup: empty-market liquidityIndex inflation via flash-loan premiums, Ethereum, tx 0x8d33d688def03551cb77b0463f55ae5a670f5ebf3bbb5b8aa0e284c040ae7139
2026-03-15 | EtherFreakers | $25k | BlockSec weekly roundup: payout before settling the target token's state; transfer hook reads a stale balance, Ethereum, tx 0x89e24dbfddcbc566c4b5f539e588bacee9ef72682119892977afa0279abd2942
2026-03-11 | Planet Finance | $10k | BlockSec weekly roundup: discount settlement treats new borrows as accrued interest, BNB Chain, tx 0x5f4580486f2cc06ab9140ce5e3e04e414e1e584329b64791fda4684e7dde5ec9
2026-03-08 | LEDS | $64k | BlockSec weekly roundup: chained unguarded deflationary mechanisms deplete pair reserves, BNB Chain, tx 0x26081ccd74296e45ccfb6031cea37a162748e0b81a110f9e657b155ee23f79da
2026-03-03 | V4 Router by z0r0z | $42k | BlockSec weekly roundup: hardcoded calldata offset bypassed by non-standard ABI encoding, Ethereum, tx 0xfe34c4beee447de536bbd3d613aa0e3aa7eeb63832e9453e4ef3999924ab466a
2026-03-02 | ACPRoute | $58k | BlockSec weekly roundup: job state loaded into memory instead of storage, disbursements not persisted, Base, tx 0xe94a5ed54d0a9aa317c997607d7d1ea9828ad47626d7794b0e4020ff49cdf9a0
2026-03-01 | BUBU2 | $19.7k | BlockSec weekly roundup: unbounded trigger interval let accumulated burn rounds drain pair reserves, BNB Chain, tx 0x1bc0a65cb33a839d44425016b11ed51e325997afe61c5bb6cc4bbe93a330141c
2026-02-27 | Unknown signature-verification contract | $180k | BlockSec weekly roundup: signature verification missing an empty-array check, BNB Chain, tx 0x91f4526052060d7137919a8e2bb3ce6c2169e5a376ab002c4745f69841cfd784
2026-02-25 | HedgePay | $15.7k | BlockSec weekly roundup: withdrawal did not update the staked balance, BNB Chain, tx 0x5f2ea6cb43d14986188fa2f474d9e22502fa95cc76cab72cd6ba1ba146ed137f
2026-02-23 | STO | $16.1k | BlockSec weekly roundup: burn mechanism enabled pool price manipulation, BNB Chain, tx 0x8ba17bea937f062743ef85b1f1f22504d79b2499dece96ccb6171aae5a54020c
2026-02-19 | PearlDriver | $40.3k | BlockSec weekly roundup: unchecked overflow in bonding-curve buy(), BNB Chain, tx 0xb4a29409cbd018956746f90d285f427175070c735c36ff3bc2f3c4a4bbaae705
2026-02-14 | OCA | $422k | BlockSec weekly roundup: post-swap deflationary clawback returned sold tokens to the caller, BNB Chain, tx 0xcd5979352d9b42ccb7780d5344fac08d1d46591a592ab284a588e2156cf44906
2026-02-14 | SOF | $225k | BlockSec weekly roundup: transfer override burned tokens from the Uniswap V2 pair balance, BNB Chain, tx 0xcb5b22d86819b84ef176aee2d6b89f687e74d829560de1bcc63d53fcb2ac68f8
2026-02-10 | Unknown intermediary contract | $10k | BlockSec weekly roundup: unchecked balance withdrawal from an intermediary contract, BNB Chain, tx 0x380cd298a607d4422edc640b7f5a907ec0792841ee5fc963d265b1189397c905
2026-01-28 | XPlayer | $717k | BlockSec weekly roundup: burn mechanism let privileged addresses burn tokens from the pool, BNB Chain, tx 0x9779341b2b80ba679c83423c93ecfc2ebcec82f9f94c02624f83d8a647ee2e49
2026-05-10 | Renegade darkpool proxy | $220k | BlockSec weekly roundup: access control vulnerability, chain unstated
2026-04-29 | Ycdeal3 | $398k | BlockSec weekly roundup: access control vulnerability, chain unstated
2026-04-28 | JUDAO Token | $228k | BlockSec weekly roundup: access control vulnerability, chain unstated
2026-04-28 | JetonRouter | $229k | BlockSec weekly roundup: business logic flaw, chain unstated
2026-04-28 | QNT | $125k | BlockSec weekly roundup: access control vulnerability, chain unstated
2026-02-07 | LZMultiCall | $142k | BlockSec weekly roundup: users approved allowances to an arbitrary-call contract, Ethereum

DefiLlama hacks API (retrieved 2026-09-28): pre-2025 EVM entries absent from the dataset, the other lists and DeFiHackLabs

2024-12-29 | Fegex | $1.07m | DefiLlama: cross-chain message spoofing (bridge & cross-chain), Ethereum, BSC, Base
2024-12-01 | Clipper | $450k | DefiLlama: deposit logic flaw (protocol logic), Optimism, Base
2024-09-20 | OcelotDex | $980k | DefiLlama: infinite mint (token & share accounting), Ethereum
2024-05-10 | Galaxy Fox | $330k | DefiLlama: improper access control (access control), Ethereum
2024-03-15 | MOBOX | $750k | DefiLlama: borrow logic flaw (protocol logic), Optimism
2024-03-11 | Blastoff | $600k | DefiLlama: unknown (protocol logic), Blast
2023-09-01 | SharedStake | $175k | DefiLlama: ownership takeover (access control), Ethereum
2023-07-28 | Pond0x | $2.20m | DefiLlama: arbitrary external call (access control), Ethereum
2023-07-25 | EraLend | $3.40m | DefiLlama: read-only reentrancy (reentrancy), zkSync Era
2023-06-15 | Hashflow | $605k | DefiLlama: token approval abuse (access control), Ethereum, Arbitrum, Avalanche, BSC, Polygon
2023-05-19 | WDZD Swap | $1.00m | DefiLlama: swap logic flaw (protocol logic), Binance Smart Chain
2023-02-27 | DungeonSwap | $728k | DefiLlama: improper access control (access control), BSC
2023-01-16 | LendHub | $6.00m | DefiLlama: incorrect share accounting (token & share accounting), Heco
2022-10-27 | UvToken | $1.50m | DefiLlama: improper access control (access control), BSC
2022-10-17 | MTDAO | $702k | DefiLlama: deposit logic flaw (protocol logic), BSC
2022-09-05 | DAO Swap | $580k | DefiLlama: improper access control (access control), Binance Smart Chain
2022-06-08 | ApolloX | $2.15m | DefiLlama: signature verification flaw (input validation), BSC
2022-05-18 | Feminist Metaverse | $540k | DefiLlama: improper access control (access control), Binance Smart Chain
2022-05-13 | Blizz Finance | $8.30m | DefiLlama: stale oracle price (oracle manipulation), Avalanche
2022-03-31 | Ola Finance | $4.67m | DefiLlama: reentrancy (reentrancy), Fuse
2022-02-18 | Rigoblock | $464k | DefiLlama: improper access control (access control), Ethereum
2022-02-08 | Superfluid | $8.70m | DefiLlama: missing input validation (input validation), Polygon
2021-11-03 | Vesper Finance | $3.37m | DefiLlama: spot price manipulation (oracle manipulation), Ethereum
2021-10-29 | AutoShark | $580k | DefiLlama: reward logic flaw (protocol logic), BSC
2021-09-03 | Siren | $3.50m | DefiLlama: reentrancy (reentrancy), Polygon
2021-08-25 | Dot.Finance | $430k | DefiLlama: spot price manipulation (oracle manipulation), Binance Smart Chain
2021-08-13 | NEKO | $2.20m | DefiLlama: improper access control (access control), Binance Smart Chain
2021-08-08 | Zerogoki | $670k | DefiLlama: oracle misconfiguration (oracle manipulation), Ethereum
2021-07-14 | ApeRocket | $1.26m | DefiLlama: reward logic flaw (protocol logic), BSC
2021-06-24 | SharedStake | $500k | DefiLlama: improper access control (access control), Ethereum
2021-06-20 | Polydex | $500k | DefiLlama: reentrancy (reentrancy), Polygon
2021-06-16 | Alchemix V2 | $6.50m | DefiLlama: borrow logic flaw (protocol logic), Ethereum
2021-06-10 | EvoDefi | $1.00m | DefiLlama: reward logic flaw (protocol logic), BSC
2021-05-24 | AutoShark | $823k | DefiLlama: reward logic flaw (protocol logic), BSC
2021-05-23 | Bogged Finance | $3.00m | DefiLlama: arithmetic error (token & share accounting), BSC
2021-02-12 | BT Finance | $1.50m | DefiLlama: spot price manipulation (oracle manipulation), Ethereum
2020-11-02 | Axion | $500k | DefiLlama: infinite mint (token & share accounting), Ethereum

BlockSec incident API (POST https://blocksec.com/api/v1/attack/events, retrieved 2026-09-29): incidents whose transactions and names are absent from the dataset and other lists

2026-04-28 | Unknown Ethereum contract 0xebaaab69 | $983k | BlockSec incident API: access control issue, Ethereum, tx 0xebaaab69baa3cd2543eb80ecfb8e3ed226b9e5a6f5694891a8adf4edbcbd8107
2026-04-27 | Unknown Ethereum contract 0xa41fe650 | $708k | BlockSec incident API: access control issue, Ethereum, Base, tx 0xa41fe6509de9ea1df777359e9603076be8f1aced11812b8f0df6e68b02287012
2026-01-30 | Gyro.finance | $700k | BlockSec incident API: arbitrary call, Arbitrum, Ethereum, tx 0x51c22898a9b9f519a10b0a0be89b9d51c0248adb80cc0f89e57437e15e6c60c7
2025-11-07 | Unknown BSC contract 0xc94143fd | $230k | BlockSec incident API: vulnerable price dependency, BSC, tx 0xc94143fd6e7e7f05790902d66956adcf39b60bdda1e555f9963d7b1d32188825
2025-10-29 | Unknown Base contract 0x4449114c | $218k | BlockSec incident API: access control issue, Base, tx 0x4449114ceaedd11e8f1363c5e53507198323a63cb6958dc26078fc016d0d4b27
2025-10-14 | Unknown Ethereum contract 0x57463979 | $120k | BlockSec incident API: access control issue, Ethereum, tx 0x57463979c56a133b522ac073f81d3c6712372d8ee83a5f6c4a9e5f05916029db
2025-09-30 | Unknown Ethereum contract 0xfc1086c8 | $1.10m | BlockSec incident API: access control issue, Ethereum, tx 0xfc1086c8974db1d9778fca0e115264e1ad65e9ddad66af32a2960c2ccb42d09a
2025-09-02 | Unknown BSC contract 0x4216f924 | $13.00m | BlockSec incident API: others, BSC, tx 0x4216f924ceec9f45ff7ffdfdad0cea71239603ce3c22056a9f09054581836286
2025-08-28 | Panoptic | $400k | BlockSec incident API: others, Ethereum, tx 0x67a45dfe5ff4b190058674d7c791bbdc48e889f319f937c24fa13a5f9093f088
2025-07-23 | Unknown BSC contract 0xb92d3594 | $615k | BlockSec incident API: lack of slippage protection, BSC, tx 0xb92d3594b818470cc3f6c03eff4a9c5704d87df9749557336545c39c7b2bfed9
2025-06-22 | Unknown BSC contract 0x91a8b4d7 | $403k | BlockSec incident API: access control issue, BSC, tx 0x91a8b4d7755b0ded860fbeefc0271b39d39fb069f9f921b107c73ab0e95e3120
2025-04-24 | Zora token | $128k | BlockSec incident API: business logic flaw, Base, tx 0xf71a96fe83f4c182da0c3011a0541713e966a186a5157fd37ec825a9a99deda6
2025-04-01 | OPC | $107k | BlockSec incident API: business logic flaw, BSC, tx 0x65a29faf44c5be567e9ea2aa419254263a1b8553799258d9e36769a06ceac109
2025-02-13 | Unknown Avalanche contract 0xfa11f489 | $170k | BlockSec incident API: access control issue, Avalanche, BSC, Ethereum, Base, tx 0xfa11f4897351a6389ad642f59846dd099f235013ff41dd8a725d4fd910aedee6
2025-02-08 | Unknown Arbitrum contract 0x4b75157d | $188k | BlockSec incident API: access control issue, Arbitrum, tx 0x4b75157d64bb371380bc83256ee36034effb07c532b8623a34154aa881df9798
2024-12-10 | Unknown BSC contract 0xc96287ca | $640k | BlockSec incident API: access control issue, BSC, tx 0xc96287cadfc96afd715ffeae25fd07b19d3c06b83dff54ffd7ad4633882d7b24
2024-10-05 | EGA Token | $554k | BlockSec incident API: lack of slippage protection, BSC, tx 0xece4a4ac46660618ecee43826fc6f89fe4beaef87ca5e5786f763892b48bc999
2024-09-11 | Inferno | $440k | BlockSec incident API: lack of slippage protection, Ethereum, tx 0x7f78389cdc19c59c402fa9dddabcdbe7b9e6630f124362a764c0826ac863903c
2024-05-24 | Kraken | $3.00m | BlockSec incident API: accounting error, Base, tx 0xfbf6b17a9de7f9e1e97eb48dc68a993f7663d4b9530a3cd6cc262e554549e59d
2024-01-31 | CheckDot Protocol | $120k | BlockSec incident API: access control issue, BSC, tx 0xdd19e3a1657f8381b561c4d6c9b61be67380e10fd4d367ccad6e8cf28c114e72
2023-11-12 | MEV Bot 0xa24734 | $150k | BlockSec incident API: access control issue, Ethereum, tx 0xdfbfb0387129541c65934e71deee404ea70de6629258ae49d9f24bcf6e866ea6
2023-08-03 | MEV Bot 0xd61492 | $800k | BlockSec incident API: lack of input validation, Arbitrum, tx 0x864c8cfb8c54d3439613e6bd0d81a5ea2c5d0ad25c9af11afd190e5ea4dcfc1f
2023-02-24 | EFVault | $5.10m | BlockSec incident API: storage collision, Ethereum, tx 0x1fe5a53405d00ce2f3e15b214c7486c69cbc5bf165cf9596e86f797f62e81914

2026-09-26–2026-08-22

2026-09-26 | DAOstack | 4.025 ETH | permissionless newOrganization let an attacker mint REP on an existing Reputation contract and install itself as a scheme on the Genesis Alpha Avatar
2026-09-21 | DoinGud | 35,380 USDC | acceptOffer replay via missing offer cleanup on the amount=0 path
2026-09-21 | GaslessReservoirEnabler | 8.72 WETH across 466 approvers | erc20WithTransfersAndExecute let a whitelisted module run unvalidated transferFrom calldata
2026-09-21 | InternetToken | 5.85 WETH | permissionless swapV3 with a caller-supplied pool let a fake callback mint INT
2026-09-18 | Likwid | 74.31 BNB | missing pairDelta update in leverage=0 margin borrow froze the AMM quote
2026-09-16 | Startale | about $2.9k | transient-storage init flag outlived the constructor and let anyone reinitialize ERC-7579 accounts
2026-09-16 | Flamincome | about $346k net; $595k gross | permissionless Convex stakeFor inflated Strategy NAV so VaultYUSDT overpaid on withdrawAll
2026-09-16 | PrimeFinance | 425.5 WHYPE | permissionless overwrite with a stale signed oracle report drained the lending pool
2026-09-16 | Nimiq | $50,464 | GSN forwarder skipped signature checks and trusted an attacker-chosen paymaster
2026-09-15 | rsETH Safe module router | 2,900 aEthrsETH, about $7.8m | nested self-referential multicall authorization bypass drained a Gnosis Safe via DELEGATECALL
2026-09-15 | BonfireSwap | about 66 BNB | missing caller authorization let anyone force-sell approved holders' tokens
2026-09-12 | SpiralHookV2 | 10.707 ETH | Uniswap V4 spot-price borrow plus a tx.origin-keyed same-block guard bypass
2026-09-12 | Yam Finance | about $121k | dormant-DAO quorum governance takeover drained legacy UMA farming contracts
2026-09-11 | ORB | about 45 BNB | leveraged pool buyout and refund-before-sell reentrancy drained a burnLP-depleted reserve
2026-09-11 | GDC | 35.34 BNB | chained EOA bypass, liquidity misclassification, burn mismatch and reentrant tax-free exit
2026-09-09 | EtherFi AtomicQueue | about 15.45 ETH | missing solver access control drained victims' liquidETH allowances
2026-09-09 | OMNI404 | about 3.02 ETH | ERC-404 dual ID/amount transfer interpretation drained pool WETH
2026-09-09 | Unifi Protocol | 5.86 BNB | unregistered caller-supplied pool trusted for reward eligibility and math
2026-09-09 | BeatXswap | about $77.5k drained | slot0 spot-price oracle drained vesting BTX reserves
2026-09-09 | Enso Finance | about 5.6 ETH | short-window Uniswap V3 TWAP enabled an overvalued strategy deposit
2026-09-09 | Zentra Finance | about $143k | aToken burn clamped to zero so repayWithATokens cleared debt without burning
2026-09-08 | OrderFactory | about 24.7 ETH | missing access control on createOrderForBuyer drained buyer accounts
2026-09-07 | RouterDrain | 62.28 WBNB across 29 victims | permissionless swap entry let a fake V3 pool abuse router allowances
2026-09-07 | Cozy Finance | about $160.8k | unverified UMA optimistic-oracle trigger enabled unbacked protection-token redemption
2026-09-05 | DHC | about $71.8k | repeatable claim due to a missing claimed flag
2026-09-05 | Reddio | about 9.25 ETH | cross-share-class balance double count via permissionless registerErc20
2026-09-05 | SecuredFi | about $104k | same-block self-trade manipulated getMarketUnitPrice to fabricate collateral
2026-09-03 | Notional Finance | about $1.73m | ERC1155 fCash mint overflow drained escrow
2026-09-01 | Reflexer GEB | 5.94 ETH | shared GebProxyActions library registered as SAFE owner
2026-08-31 | Float Protocol | 10.71 ETH | Uniswap V3 spot-price manipulation of Hypervisor LP shares
2026-08-27 | CashCowCoin | 165.47 WBNB | burn plus premature sync() drained the PancakeSwap pair
2026-08-26 | Enjin CryptoItems | 5,231,353 ENJ | unprotected registry reinitialization enabled manager takeover
2026-08-23 | Arrakis G-UNI | 2.94 ETH | Uniswap V3 spot-price manipulation of vault mint/burn

2026-08-31–2026-07-28

2026-08-31 | Balancer V1 BPool | $234,000 | joinswapPoolAmountOut fixed-point rounding minted 4,408.8 BPT for 1 satoshi after WBTC reserve compression
2026-08-27 | Moonwell MAMO market | approximately $9.1m residual borrower obligations; $11.03m gross borrows | direct underlying transfers inflated mMAMO exchange rate past the mint-path supply cap while thin-market buying lifted the oracle price
2026-08-23 | Term Finance vaults | approximately $8.5m | governance-token majority acquired cheaply passed malicious proposals that zeroed the timelock and drained strategy vaults
2026-08-21 | The Sandbox SAND OFT bridge | approximately $686k actual Ethereum escrow depletion | approveAndCall confused-deputy callback overwrote LayerZero delegate on Base and BNB Chain; nominal unbacked mints excluded
2026-08-18 | Maya Protocol | $1.7m | trade-account, outbound and pool-accounting bugs
2026-08-15 | FoxMarket | $118.7k | spot-quote and LP-bond manipulation
2026-08-11 | Harmony L1 | $3.2m | unauthorized ONE mint; distinct from Horizon Bridge
2026-08-10 | USM | $136k | redemption split-invariance and rounding flaw
2026-08-09 | Coinsbuy | $7.9m | payment-processor wallets drained
2026-08-09 | Coreum Bridge | $200k | fake deposits or relayer-verification failure
2026-08-08 | Atomic Green | $29,984 | signature replay plus price manipulation
2026-08-06 | Unistreets | $17,750 | arbitrary calldata against LP-NFT positions
2026-08-03 | RISEx | $673,011.56 | XLP-vault misconfiguration
2026-08-02 | LOOPSDAO / LpdFi | $690k | manipulable spot-price dependency
2026-08-02 | MOKE | $907.7k | unprotected claim path
2026-07-30 | Set Protocol | $9.6k | insufficient state locking in pre-issue hook
2026-07-30 | Swan Treasury | $625k | hardcoded or leaked offchain signer
2026-07-28 | Crypto DAO / Crypto Pro | $52k | missing access control
2026-07-28 | LULA | $578.1k | privileged recycle path and price manipulation

2026-07-26–2026-07-15 

2026-07-26 | WEMIX$ | $6.25m | owner privilege or key used for unauthorized mint
2026-07-26 | Garden Finance | $450k | solver database compromise and fraudulent HTLC release
2026-07-26 | ChainConnect | $650k | bridge unauthorized-access failure
2026-07-25 | Bankrbot | $479,885 | project wallet or account compromise
2026-07-25 | Projekt GREEN / GOLD | $560k | reward-accounting flaw
2026-07-24 | Lien Finance | $542k | bond multiset-validation flaw
2026-07-24 | Triple-A | $11.8m | company hot-wallet compromise
2026-07-23 | Verus Bridge, second 2026 incident | $7.54m | import path allowed unbacked payout
2026-07-23 | Solido Cash | $73.4k | oracle misassignment
2026-07-22 | AFX Bridge | $24.15m | validator hot-key compromise
2026-07-22 | 42DAO | $915k | median-oracle manipulation
2026-07-21 | FlashTrade | $98k | unauthorized withdrawal path
2026-07-21 | Wanchain Cardano-BNB bridge | $10m | suspected signature or replay failure
2026-07-19 | Allbridge Core, Solana | $1.65m | pool-ratio manipulation
2026-07-16 | DefiTuna Lending | $580k | lending-contract exploit
2026-07-15 | Ostium | $18m | compromised oracle signer
2026-07-15 | TeleSwap | $735k | hot-wallet or bridge compromise

2026-07-15–2026-06-20 

2026-07-15 | BarnBridge | $776k | malicious governance upgrade
2026-07-15 | Cascade | $1,343,921 | mark-price and liquidation manipulation
2026-07-14 | Drips Network | $24.9k | unsafe integer cast
2026-07-13 | Lumi Finance | $270k | smart-account validation side effect or paymaster flaw
2026-07-13 | Chi Protocol | $8.5k | hardcoded $1 redemption assumption
2026-07-11 | Bonzo Lend | $9.05m | third-party oracle failure
2026-07-06 | BonkDAO | $20m | governance takeover
2026-07-02 | Hinkal | $820k | proofless deposit path
2026-06-28 | AIDC | $121k | token-logic vulnerability
2026-06-25 | Polymarket frontend | $3.1m | frontend supply-chain drain
2026-06-23 | SecondFi / Yoroi | $2.4m | predictable private keys across 374 wallets
2026-06-21 | Taiko Bridge | $1.7m | forged SGX proofs
2026-06-21 | Quicksilver Zone | $3.5k | unchecked proof mint

2026-06-19–2026-06-05 

2026-06-19 | Namada Shielded Pools | $600k | IBC-transfer logic flaw
2026-06-19 | mySwap CL | $300k | concentrated-liquidity pool exploit
2026-06-17 | Aztec Private Rollup Bridge | $2.16m | deprecated bridge or escape-hatch flaw
2026-06-17 | Little Boy Plus | $367k | zero-transfer or business-logic flaw
2026-06-14 | Aztec Connect Router | $2.1m | incomplete proof verification
2026-06-10 | Raydium deprecated AMM v3 | $1.34m | LP-mint validation failure
2026-06-10 | Secret Network-Axelar IBC bridge | $4.67m | missing source-channel checks
2026-06-09 | Humanity Protocol | $31m | foundation key compromise
2026-06-09 | Asterix Labs | $40k | DN404 or BT404 code flaw
2026-06-09 | Haedal Vault | $915,179 | cross-version deposit/share-accounting flaw
2026-06-09 | NovaBox | $93.6k | reward-distribution logic flaw
2026-06-09 | Token of Power | $1.58m | Aragon-governance takeover
2026-06-08 | Syscoin Bridge | $10m | verification failure and unauthorized mint
2026-06-08 | Ambient Finance | $110.6k | surplus-collateral accounting flaw
2026-06-08 | OpenMonero P2P | $62.9k | server or root compromise

2026-06-04–2026-05-26 

2026-06-04 | ATM token | $243.5k | custom transferFrom flaw
2026-06-04 | BYToken | $87,402 | public auto-burn and reserve manipulation
2026-06-03 | ApeBond | $3,421 | duplicate pool IDs enabled overmint
2026-06-01 | TesseraDAO | $2.4m | key or control compromise and unauthorized mint
2026-06-01 | ATOHook | $25k | storage-slot collision
2026-05-31 | Fluid Merkle rewards | $215k | proposer or approver-key compromise
2026-05-30 | Gravity Bridge | $5.4m | signing or contract-key compromise
2026-05-30 | Alephium TokenBridge | $815k | forged backend messages
2026-05-29 | YSDAO | $19.5k | reserve manipulation
2026-05-28 | ONTR | $98.2k | broken onlyOwner or re-owning renounced token
2026-05-27 | Stake DAO vsdCRV OFT | $91k | deployer-key compromise and peer repointing
2026-05-27 | Superfortune / GUA | approximately $5.66m realized | multisig-recipient tampering

2026-05-25–2026-05-11 

2026-05-25 | WUSD.fi / GLOVE | $200k | incentive or Sybil design exploit
2026-05-25 | Third-party Gnosis Safe SquidRouterModule | $3.2m | weak module authorization; unaffiliated with Squid Router
2026-05-24 | StablR EURR / USDR | $2.8m | suspected key compromise
2026-05-23 | Mure | $11.7k | signer-source bypass
2026-05-22 | Polymarket operations wallet | $573.2k gross; $409.2k net | old private-key compromise
2026-05-20 | RetoSwap | $2.7m | fake arbitrator ACK
2026-05-19 | Bankr AI agent | $440k | prompt or social-engineering compromise
2026-05-19 | HermesVault | $29,466 | withdrawal-verification bypass
2026-05-18 | Echo Protocol eBTC | $821.7k | admin-key compromise and unbacked mint
2026-05-15 | THORChain Asgard | $10.7m | TSS or vault-key leakage
2026-05-13 | Transit Finance legacy TRON contract | $1.88m | distinct from dataset’s 2022 Transit incident
2026-05-13 | ShapeShift FOX Colony | $132.7k | meta-transaction or DSAuth flaw
2026-05-12 | Aurellion Labs | $456k | reinitializer or diamondCut flaw
2026-05-12 | SQ Protocol | $346.1k | hardcoded owner or backdoor
2026-05-11 | Huma Finance V1 | $101.4k | deprecated credit-pool logic flaw

2026-05-11–2026-04-22 

2026-05-11 | TAC cross-chain system | $2.854m | TON-side bridge failure
2026-05-04 | SmartCredit Leveraged Lido | $72k | leveraged-position contract exploit
2026-05-01 | Bisq v1 | $876k | trade-verification bypass
2026-04-30 | Wasabi Protocol | $5.7m | AWS heap-dump or key compromise
2026-04-29 | Syndicate Commons bridge | $380k | upgrade-key compromise
2026-04-29 | Sweat Foundation | $3.5m | token-contract vulnerability
2026-04-29 | Aftermath perpetuals | $1.14m | negative builder-fee logic
2026-04-28 | YieldCore | $398k | missing caller authorization
2026-04-27 | ZetaChain GatewayEVM | $334k | arbitrary-call issue
2026-04-27 | Singularity Finance | $413k | oracle fee-tier misconfiguration
2026-04-26 | Scallop deprecated rewards contract | $142k | uninitialized accumulator
2026-04-25 | Purrlend | $1.52m | admin-multisig compromise or timelock gap
2026-04-22 | Kipseli Router | $72,350 | token or decimal validation flaw

2026-04-21–2026-04-05 

2026-04-21 | Volo Vaults | $3.5m | private-key compromise
2026-04-20 | Thetanuts Finance first-depositor incident | $50k | share-inflation flaw; distinct from existing June incident
2026-04-20 | Juicebox V3 / REVLoans | $52k | borrowFrom spoofing
2026-04-18 | Kelp DAO | approximately $293m | poisoned RPC or DVN path plus single-verifier configuration
2026-04-16 | Rhea Finance | $18.4m | missing slippage protection in leveraged trading
2026-04-16 | Grinex | $15m USDT | hot-wallet compromise
2026-04-14 | CowSwap frontend | $1.2m | domain or frontend supply-chain attack; distinct from existing 2024 CoW row
2026-04-13 | Hyperbridge | $2.5m | forged messages and admin-token mint
2026-04-13 | Dango | approximately 1.9m USDC depleted; 410,010 USDC bridged | insurance-fund sign-check failure; the user-supplied OpenUSDT lead was merged here because its date and 410,010-USDC figure identify Dango's documented bridge outflow; funds returned
2026-04-13 | MONA | $60,950 | deferred LP-burn flaw
2026-04-12 | SubQuery Network | $134k | missing onlyOwner
2026-04-11 | Zerion | $100k | employee social engineering or hot-wallet compromise
2026-04-09 | Aethir bridge | $90k realized | access-control failure
2026-04-07 | TGAI | $11,940 | reserve manipulation
2026-04-05 | Denaria | $165k | contract exploit

2026-04-04–2026-03-22 

2026-04-04 | TMM / USDT | $1.665m | reserve manipulation
2026-04-03 | Silo V2 | $392k | oracle misconfiguration
2026-04-02 | SAS Token | $12k | deferred burn and reserve manipulation; BlockSec tx 0x878e214a895b057e2f284a084135a6dbe5fe3d696402da6380547a3e5696adc5
2026-04-01 | Drift | approximately $285m | social-engineering or admin compromise plus fake collateral or oracle
2026-03-31 | LML staking | $950k | spot-price and reward manipulation
2026-03-28 | GoonFi v2 | $254k | program configuration or mispricing
2026-03-23 | BCE / USDT | $679k | burn or reserve manipulation
2026-03-23 | Bitcoin Depot | $3.665m | settlement-credential compromise
2026-03-22 | Resolv | $25m | offchain signing key used to mint unbacked USR

2026-03-12–2026-02-22 

2026-03-12 | AM / USDT | $131k | contract or reserve manipulation; BlockSec tx 0xd0d13179645985eae599c029574e866d79b286fbea395b66504f87f31629f859
2026-03-12 | Stake DAO Votemarket | $176k | L1BlockOracleUpdater or forged-vote path
2026-03-12 | Aave V3 CAPO configuration | $862k | oracle-configuration error causing wrongful liquidations
2026-03-11 | DBXen | $150k | ERC-2771 sender mismatch
2026-03-10 | MT-WBNB | $242k | pool manipulation; BlockSec tx 0xfb57c980286ea8755a7b69de5a74483c44b1f74af4ab34b7c52e733fc62dfca6
2026-03-09 | Gondi V3 | $230k | contract exploit
2026-03-07 | Molt EVM | $127k | contract exploit; BlockSec tx 0x10b7ec56e852351de4951ab2a91fca4099fc4f385dd2171951476c3d497fe03d
2026-03-06 | Solv BRO vault | $2.7m | vault exploit
2026-03-02 | Inverse Finance | $240k | lending or oracle exploit
2026-03-02 | Curve LlamaLend | $822k borrower equity; $240k attacker profit | lending-market exploit
2026-02-27 | Stake Nova | $137,014 | staking-contract exploit
2026-02-26 | FOOMCASH | $2.26m | contract exploit
2026-02-25 | Holdstation | $462k | supply-chain compromise
2026-02-23 | DGLD | $250k | token or contract exploit
2026-02-22 | Blend Pools V2 | $10.2m | lending-pool exploit

2026-02-21–2026-01-17 

2026-02-21 | IoTeX / ioTube | $4.4m | bridge compromise
2026-02-20 | Veil Cash | $5k | contract exploit
2026-02-01 | CrossCurve | $3m | cross-chain contract exploit
2026-01-31 | Step Finance | approximately $40m treasury impact | executive-device compromise
2026-01-29 | Revert Lend | $50,101 | lending-contract exploit; BlockSec tx 0x10429eaeb479f9149854e4aeb978a35ac02d9688f6e22371712b3878c63a64ab
2026-01-25 | SwapNet | $13.43m | contract exploit
2026-01-25 | Aperture Finance | $3.67m | contract exploit
2026-01-21 | SagaEVM | $7m | execution-layer exploit
2026-01-20 | MakinaFi | $4.13m | vault exploit
2026-01-19 | SynapLogic | $186k | swap parameter-validation and overdistribution flaws
2026-01-17 | Meteora | $1.5m USDC | fake OTC-escrow social engineering

2026-01-14–2026-01-01 

2026-01-14 | Futureswap, second incident | $74k | reentrancy or over-minted LP redemption
2026-01-08 | Truebit | $26.44m | smart-contract exploit
2026-01-07 | Polycule | $230k | trading-bot contract exploit
2026-01-06 | Fusion by IPOR | $336k USDC | older Arbitrum vault or EIP-7702 delegated-account flaw
2026-01-05 | USDGambit and TLP | $1.5m | deployer-account or ProxyAdmin compromise
2026-01-05 | TMX | $1.4m | LP-mint or stake accounting loop
2026-01-01 | PRXVT | $97k | CREATE2 or Sybil exploit against staking contract

2025

2025-12-30–2025-12-17 

2025-12-30 | Unleash Protocol | $3.9m | malicious multisig-controlled upgrade
2025-12-27 | DeBot wallet | $255k | wallet-service or private-key compromise
2025-12-27 | Flow execution layer | $3.9m | execution-layer vulnerability
2025-12-26 | Trust Wallet browser extension 2.68 | $8.5m | malicious internal-code modification or supply-chain incident
2025-12-17 | Futureswap, first incident | $830k | flash-loan governance takeover

2025-12-12–2025-11-13 

2025-12-12 | Aevo legacy Ribbon DOV vault | $2.7m | vulnerability introduced during upgrade
2025-12-12 | ZEROBASE frontend | $123k reported | frontend compromise and malicious approvals
2025-12-11 | 0G Foundation reward contract | $520k | infrastructure breach or privileged access
2025-12-04 | USPD | $1m | clandestine proxy initialization and unauthorized mint
2025-12-02 | Goldfinch old contract | $330k | legacy-contract approval exploit
2025-11-27 | Upbit | $30.3m | Solana-wallet or private-key derivation failure
2025-11-24 | BasisOS Agentic FoF | $531k | vault security breach
2025-11-23 | Port3 / NEXA bridge | $830k | boundary-condition access-control failure and unauthorized mint
2025-11-21 | Aerodrome / Velodrome domains | $700k | registrar or domain hijack
2025-11-20 | GANA Payment | $3.1m | project-wallet compromise
2025-11-13 | Hyperliquid HLP / POPCAT | $4.95m bad debt | market or oracle manipulation against HLP

2025-11-04–2025-10-15 

2025-11-04 | Moonwell wrst market | $1m | incorrect oracle price; distinct from existing 2026 Moonwell row
2025-10-31 | Garden Finance | $10.8m | solver compromise; distinct from July 2026 incident
2025-10-28 | 402Bridge | 17,693 USDC | private-key or ownership compromise
2025-10-21 | DoodiPals | $171k | treasury or project-key compromise
2025-10-20 | Sharwa Finance legacy margin trading | about $84k (0.40264081 WBTC + 10.000413 WETH attacker proceeds) | Verichains post-mortem lists Arbitrum tx 0xb0bf77475818b2501e78f0927f4131e52c6efd45bc4978992cbbe218a57e6f7f (sender 0xaa24987bab540617416b77c986f66ae009c55795): flash-loaned margin borrows from legacy LiquidityPools 0x9b6ceb59bbe4e98e6edea6226a07a0b3c8aa7320, 0x6736da3cc7f28817d4060947d41b92b26495c96d and 0xb17e214d94350274723ff4ba85015affddeee84b; an owner-called swap on legacy MarginTrading 0xeac9a2fb46c9e123c04bf0cdd850b4a6b6489e8d (pre-trade-only ratio check, caller-chosen floor) then sells margin WBTC into a manipulated Uniswap pool. Different bytecode from the FacadeTradeRouter incident 0x9f8b4841f805ec50cc6632068f759216d85633fbbe34afde86b97bbc41c23ead
2025-10-19 | Astra Nova | $9.09m | third-party managed-account compromise
2025-10-15 | Typus Finance | $3.44m | oracle-module exploit

2025-09-28–2025-08-16 

2025-09-28 | dTRINITY adapters | $56k | adapter-contract exploit
2025-09-27 | Hyperdrive | $782k | arbitrary-call vulnerability
2025-09-24 | GriffinAI / GAIN bridge | $3m | bridge key or misconfiguration
2025-09-24 | SBI Crypto | $21m | custodial-wallet compromise
2025-09-23 | Seedify SFUND bridge | $1.7m | developer-key compromise and unauthorized mint
2025-09-22 | UXLINK | $11m | deepfake or social-engineering compromise of Safe key holders
2025-09-14 | Yala bridge | $7.64m USDC | temporary deployment-key abuse
2025-09-12 | Kame Aggregator | $1.32m | arbitrary executor calls
2025-09-12 | Shibarium Bridge | $2.4m | validator-key takeover
2025-09-08 | Nemo Protocol | $2.4m | Sui protocol exploit
2025-09-08 | SwissBorg SOL Earn | $41.5m | compromised partner API
2025-09-02 | Bunni | $8.4m | liquidity-management contract exploit
2025-08-27 | BetterBank | $5m | arbitrary mint
2025-08-16 | D3X AI | $158.9k | spot-price manipulation

2025-08-14–2025-06-18 

2025-08-14 | BtcTurk | $54m | second custodial-wallet incident
2025-08-12 | ODIN.FUN | $7m | price-manipulation exploit
2025-07-28 | SuperRare | $730k | incorrect Merkle-root permission check
2025-07-24 | WOO X | $14m | phishing compromise of developer environment
2025-07-19 | CoinDCX | $44.2m | server or corporate-wallet breach
2025-07-16 | BigONE | $27m | supply-chain alteration of account and risk-control servers
2025-07-12 | Pundi AI token swap | $6.57m | deployment front-running and unauthorized mint
2025-07-10 | Kinto | $1.55m | unlimited mint used against Morpho vault or Uniswap pool
2025-07-09 | Texture | $2.2m | Solana protocol exploit
2025-07-09 | ZKSwap L1 bridge | $5m | proof-verification failure
2025-06-25 | Silo Labs unreleased leverage module | $542k | pre-release contract exploit
2025-06-21 | Hacken HAI mint key | $250k realized | minting-key leak
2025-06-18 | Nobitex | $90m | exchange-wallet compromise

2025-06-06–2025-05-28 

2025-06-06 | ALEX Protocol | $8.37m | self-listing verification flaw
2025-06-01 | Force Bridge | $3.7m | malicious Docker-image or supply-chain injection
2025-05-30 | Malda | $285k | attacker-supplied Comptroller in migrator
2025-05-28 | Cork Protocol | $12m | validation flaw

2025-05-22–2025-04-11 

2025-05-22 | Nexo-related contract | $31,535 | contract exploit
2025-05-16 | Nitron | $950,559 | oracle exploit
2025-05-11 | MobiusDAO | $2.15m | contract exploit
2025-05-08 | BitoPro | $11.5m | hot-wallet compromise
2025-04-27 | QuantMaster | $100k | malicious insider code
2025-04-26 | Loopscale | $5.8m | oracle manipulation
2025-04-26 | Term Labs tETH | $1.65m gross; $650k net | term-repo contract exploit
2025-04-24 | ACB | $22,804 | contract exploit
2025-04-18 | NUMA | $530k | economic or oracle exploit
2025-04-16 | R0AR | $780k | malicious developer or privileged contract action
2025-04-15 | KiloEx | $8.44m | price-oracle authorization flaw
2025-04-13 | zkSync airdrop administrator | $5m | admin-account compromise and unauthorized claim mint
2025-04-11 | Next Earth | $17k | contract exploit

2025-04-01–2025-03-01 

2025-04-01 | Zapper frontend or domain | $7.9m reported | frontend compromise and malicious approvals
2025-03-28 | Min Token | $21,415 | contract exploit
2025-03-21 | Zoth | $8.29m | malicious admin upgrade
2025-03-18 | Four.Meme, second incident | $19.5k | second launchpad exploit
2025-03-18 | Voltage Finance | $320k | contract exploit
2025-03-14 | Berally | $86,725 | contract exploit
2025-03-05 | Pond.fun | $145k | insider or key compromise
2025-03-01 | Zoth collateral incident | $285k | collateral-contract exploit; BlockSec tx 0xc3f70057e261af554c6acf6a372389899f0c2d7d1ebd27311e39525dee88fb39

2025-02-28–2025-01-01 

2025-02-28 | WEMIX Play Bridge Vault | $6.22m | bridge-vault compromise
2025-02-24 | Infini | $50m | payment-platform privileged-key compromise
2025-02-18 | Cardex / The Portal | $400k | contract exploit
2025-02-11 | Four.Meme, first incident | $183k | launchpad exploit
2025-02-08 | Cashverse | $107.9k | contract exploit; BlockSec tx 0x8501a9d34fc28bee21fd08505b3e4b1b0a4aec3a5496b508a290531d8eb25281
2025-02-07 | BankX | $43k | contract exploit
2025-02-04 | Ionic | $12.3m | social engineering plus fake collateral
2025-01-24 | AdsPower | $4.7m | browser-profile supply-chain compromise
2025-01-01 | NoOnes Solana bridge | $7.9m | bridge or custodial compromise

2024

2024-12-29–2024-10-24 

2024-12-29 | FEG | $1m | Wormhole or composability flaw
2024-12-17 | GemPad | $2m | lock-contract exploit
2024-12-12 | MAAT | $240k | unauthorized USDT withdrawal
2024-12-04 | Vestra DAO | $500k | staking-reward exploit
2024-12-03 | RunWay / BYC | $100k | contract exploit; BlockSec tx 0x177b87bd009e3b3aebb11cf2b88efc217d14fc1554a4675ee749eeb527d201ff
2024-12-02 | DeBox | $275k | key compromise
2024-11-10 | BGM | $450k | price manipulation; BlockSec tx 0x8580825008800b9e13266f40b41a838a521e4d0bb4abc1cb78684253b7bc9fd1
2024-11-08 | CoinPoker | $2m | hot-wallet compromise
2024-11-04 | MetaWin | $4.4m | hot-wallet or withdrawal compromise
2024-10-31 | SUNRAY Finance | $2.855m | private-key compromise
2024-10-31 | M2 exchange | $13.7m | hot-wallet compromise
2024-10-30 | Shoebill | $1.52m | oracle configuration flaw
2024-10-25 | Aark Digital | $1.9m | script or balance-update failure
2024-10-24 | Ramses Exchange | $93k | protocol exploit
2024-10-24 | Cryptobottle | $527k aggregate | contract exploit

2024-10-18–2024-09-03 

2024-10-18 | IBXtrade | $21.8m | unrefunded deposits or insider-rug candidate
2024-10-18 | Tapioca DAO | $4.7m | malware or private-key compromise
2024-09-26 | Truflation | $5.6m | treasury multisig compromise
2024-09-26 | ReHold | $700k | insider withdrawal
2024-09-22 | Bankroll Network | $230k | protocol exploit; distinct from current BankrollStack row
2024-09-20 | BingX | $45m–$52m reported | hot-wallet compromise
2024-09-19 | Banana Gun | $3m | Telegram-bot, oracle or frontend compromise
2024-09-13 | BaseBros Fi | $130k | discrete liquidity removal or insider rug
2024-09-11 | Indodax | $20m–$22m reported | hot-wallet compromise
2024-09-11 | Omnipus | $30k | refund-logic flaw
2024-09-10 | Caterpillar Coin | $1.4m | contract exploit
2024-09-03 | Pythia | $53k | staking-contract exploit

2024-08-28–2024-07-02 

2024-08-28 | Aave repay-with-collateral periphery | $56k | arbitrary call
2024-08-12 | iVest DAO | $172k | contract exploit
2024-08-07 | Nexera | $1.83m | admin credential compromise
2024-08-06 | Ronin bridge, second incident | $12m | validator or bridge incident; funds returned
2024-08-06 | OMPx | $107k | contract exploit
2024-08-01 | Convergence Finance | $210k | contract exploit
2024-07-31 | Terra IBC hooks | $5.28m | IBC hook exploit
2024-07-30 | Anzen Finance | $500k | protocol exploit; $450k returned
2024-07-26 | Casper Network | $6.7m | chain or account compromise
2024-07-25 | MonoSwap | $1.3m | malware or private-key compromise
2024-07-23 | dYdX domain | $31k | domain hijack
2024-07-23 | Spectra router | $550k | router-contract exploit
2024-07-21 | UPS, second incident | $521k | separate exploit; BlockSec tx 0x1ddf415a4b18d25e87459ad1416077fe7398d5504171d4ca36e757b1a889f604
2024-07-21 | ETHTrustFund | $2m | discrete insider or rug drain
2024-07-19 | Rho Markets | $7.6m | oracle misconfiguration; funds returned
2024-07-18 | WazirX | $230m | multisig or custody compromise
2024-07-16 | MALOU / NEVER | $240k | backdoor or insider drain
2024-07-15 | Minterest | $1.4m | lending exploit
2024-07-11 | Smart Bank Token | $56k | contract exploit
2024-07-11 | OpSec | $182k | malicious upgrade
2024-07-02 | Bittensor | $8m | malicious PyPI package or wallet drain
2024-07-02 | MintRisesPrices | $59k | contract exploit

2024-06-23–2024-05-06 

2024-06-23 | Sportsbet | $3.5m | project wallet compromise
2024-06-22 | CoinStats | $2m | AWS or malware wallet compromise
2024-06-22 | BtcTurk | $55m–$90m reported | exchange hot-wallet compromise
2024-06-17 | Dyson | $31k | contract exploit
2024-06-14 | Holograph | $14.4m nominal | former contractor or unauthorized mint
2024-06-14 | AutoChain Global | $113k | contract exploit
2024-06-10 | JokInTheBoxETH | $34k | contract exploit
2024-06-10 | YOLO Games | $1.5m | contract exploit; approximately 90% returned
2024-06-09 | Loopring Guardian / 2FA | $5m | guardian or infrastructure compromise
2024-06-09 | Lykke | $22.4m | exchange-wallet compromise
2024-06-08 | Gemholic | $3.4m | project-team drain or rug
2024-06-04 | NCD | $20k | contract exploit
2024-05-31 | DMM Bitcoin | $305m | wallet-vendor social engineering or custody compromise
2024-05-31 | TLN Protocol | $280k | contract exploit
2024-05-20 | Gala Games | $21.8m realized; $216m minted | dormant minter-role compromise
2024-05-09 | Bloom | $540k | protocol exploit; most recovered
2024-05-06 | GNUS | $1.27m | unauthorized fake-token mint across Axelar
2024-05-06 | OSN | $110k | dividend-tracker logic exploit
2024-05-06 | Perpy Finance | $132k | uninitialized proxy or fork flaw
2024-05-06 | Saturn | $8,343 | burn or sync price manipulation

2024-04-29–2024-03-17 

2024-04-29 | Rain exchange | $14.8m | exchange-wallet compromise
2024-04-28 | Ember Sword NFT auction | $195k | unverified auction-contract exploit
2024-04-14 | GFA token | $15k | missing access control
2024-04-12 | Zest Protocol | $1m | collateral-price inflation
2024-04-09 | Grand Base | $2m | deployer or admin-key compromise, or unauthorized mint
2024-04-09 | xBlast | $84.5k | project-wallet drain
2024-04-08 | Squid Game, SQUID | $87k | swap-logic flaw
2024-04-08 | UPS, first incident | $30k | separate exploit
2024-04-07 | Wall Street Memes | $18k | presale-contract exploit
2024-04-04 | CondomSOL | $922k | presale treasury or liquidity rug
2024-04-03 | Avolend Finance | $253k | discrete rug or treasury drain
2024-04-01 | OpenLeverage | $260k | contract exploit
2024-03-31 | FixedFloat, second incident | $3m | third-party service compromise
2024-03-30 | Solareum | $1m | trading-bot wallet drain
2024-03-29 | Lava | $340k | flash-loan exploit
2024-03-27 | Munchables | $62.5m | rogue developer and proxy-storage manipulation; all funds returned
2024-03-25 | ZongZiFa | $229k | invitation-reward price manipulation
2024-03-24 | Curio Ecosystem | $16m | governance or permission logic flaw
2024-03-22 | Super Sushi Samurai | $4.6m | token-contract flaw; funds returned minus bounty
2024-03-22 | Lucky Star Currency | $300k | malicious ownership transfer or drain after prior rug
2024-03-21 | AirDAO | $1.05m | social engineering and LP drain
2024-03-21 | TICKER | $900k | insider or developer theft
2024-03-20 | ParaSwap Augustus V6 | $24k | approval-contract vulnerability
2024-03-20 | Dolomite old Ethereum contracts | $1.8m | legacy-contract exploit
2024-03-20 | LayerSwap | $100k | GoDaddy or domain compromise
2024-03-17 | Remilia treasury | $6m reported | password-manager or key compromise

2024-02-28–2024-01-16 

2024-02-28 | Serenity Shield | $5.6m | project MetaMask wallet compromise
2024-02-25 | RiskOnBlast | $1.3m | discrete platform drain or rug
2024-02-24 | ZoomerCoin | $41k | flash-loan exploit
2024-02-23 | BitForex | $56.5m | suspicious exchange outflows or custody failure
2024-02-19 | Rugged Art | $32,395 | reentrancy
2024-02-16 | xPET | $254k | PvP-feature contract vulnerability
2024-02-16 | FixedFloat, first incident | $26.1m | third-party or custody compromise
2024-02-14 | Miner, MINER | $466k | double-transfer or input-validation flaw
2024-02-14 | Duelbits | $4.6m | hot-wallet compromise
2024-02-09 | PlayDapp | $32m realized; $290m nominal minted | minter or private-key compromise and two unauthorized mints
2024-02-08 | Starlay Finance | $2.1m | liquidity-index calculation flaw
2024-01-29 | Barley Finance | $130k | wBARL pod vulnerability
2024-01-28 | Goledo Finance | $1.7m | flash-loan exploit
2024-01-27 | Somesing | $11.58m | token or project-wallet exploit
2024-01-27 | Citadel Finance | $93k | price manipulation
2024-01-25 | Nebula Revelation | $180k | staking reentrancy
2024-01-25 | Saga DAO | $65,761 | treasury or project exploit; funds recovered
2024-01-23 | GMEE | $7m | unauthorized GitLab access or token mint
2024-01-23 | Orange Finance | $843.5k | admin-key compromise and malicious strategy changes
2024-01-22 | Concentric Finance | $1.7m | social engineering of deployer wallet or malicious upgrade
2024-01-22 | Bullran Index | $310k | missing permission control
2024-01-18 | Rosa Finance | $44.8k | lending-market exploit
2024-01-17 | BasketDAO | $107k | arbitrary low-level call in approval
2024-01-16 | Hector Network | $2.7m | payout-contract exploit

2023

2023-12-13–2023-07-22 

2023-12-13 | HYPR Network bridge | $220k | bridge or contract drain
2023-12-13 | OKX DEX deprecated proxy | $2.7m | proxy-admin key compromise or malicious upgrade
2023-11-22 | HTX and HECO Bridge | $99m–$113.3m reported | hot-wallet or bridge-key compromise
2023-11-19 | Kronos Research | $25m–$26m | API-key compromise
2023-11-10 | Poloniex | $114m–$126m reported | hot-wallet or private-key compromise
2023-10-31 | Unibot router | $640k | router approval drain
2023-10-07 | Stars Arena | $3m | reentrancy or share-price flaw
2023-09-24 | HTX exchange | $7.9m | hot-wallet compromise
2023-09-23 | Mixin Network | $200m | cloud-provider database compromise
2023-09-12 | CoinEx | $54m–$70m reported | hot-wallet private-key leak
2023-09-04 | Stake.com | $41.3m | hot-wallet compromise
2023-08-18 | Swerve Finance | $1.3m | governance takeover of dormant protocol
2023-07-30 | DeFiLabs | $1.6m | deployer-only withdrawal backdoor or rug
2023-07-30 | Kannagi Finance | $2.1m | malicious proxy upgrade or rug
2023-07-23 | Alphapo | $60m | hot-wallet compromise
2023-07-22 | CoinsPaid | $37.3m | social engineering or infrastructure compromise

2023-06-23–2023-02-02 

2023-06-23 | Atlantis Loans | $2.5m | malicious governance proposal and token approvals
2023-06-03 | Atomic Wallet | up to $100m | wallet-infrastructure compromise
2023-05-23 | Fintoch | $31.6m | exit scam or project-wallet drain
2023-05-20 | Tornado Cash governance | $2.2m | governance takeover
2023-05-19 | Swaprum | $3m | upgradeable backdoor or rug
2023-05-05 | Deus Finance | approximately $6.5m | stablecoin contract exploit
2023-04-28 | 0VIX | approximately $2m | oracle manipulation
2023-04-26 | Merlin DEX | approximately $1.82m | insider rug after audit
2023-04-14 | Bitrue | approximately $23m | hot-wallet compromise
2023-04-10 | GDAC | approximately $13m | hot-wallet compromise
2023-04-10 | Terraport | approximately $2m | liquidity-wallet compromise
2023-04-09 | SushiSwap RouterProcessor2 | approximately $3.3m | approval or router bug
2023-04-04 | Sentiment | approximately $1m | reentrancy
2023-04-02 | Allbridge | approximately $573k | pool or oracle manipulation
2023-03-28 | SafeMoon | approximately $8.9m | public burn or liquidity manipulation
2023-03-27 | Kokomo Finance | $4m | malicious implementation or rug
2023-03-07 | Tender.fi | approximately $1.59m | oracle misconfiguration
2023-02-27 | MyAlgo wallet | approximately $9.2m | wallet or private-key compromise
2023-02-21 | Hope Finance | $1.86m | launch-day contract substitution or rug
2023-02-02 | BonqDAO / AllianceBlock | approximately $120m reported exposure | oracle or contract exploit
2023-02-02 | Orion Protocol | approximately $3m | reentrancy

2022

2022 candidates 

2022-12-26 | BitKeep APK | approximately $8m | malicious app package or supply-chain compromise
2022-12-23 | Defrost Finance | approximately $12m | malicious upgrade or insider-rug candidate
2022-12-16 | Raydium | approximately $4.4m | admin-key exploit
2022-12-10 | Lodestar Finance | approximately $6.5m–$7m | oracle manipulation
2022-11-11 | FTX post-bankruptcy wallets | approximately $477m | key or insider compromise candidate
2022-11-10 | DFX Finance | approximately $7.5m | reentrancy
2022-11-02 | Deribit | approximately $28m | hot-wallet compromise
2022-10-21 | Sovryn | approximately $1.1m | AMM or oracle manipulation
2022-10-18 | Moola Market | approximately $8.4m–$9.1m | oracle manipulation
2022-08-02 | Slope wallet | approximately $8m | seed logging or wallet supply-chain flaw
2022-07-28 | Nirvana Finance | approximately $3.5m | oracle manipulation
2022-07-23 | Audius governance | approximately $6.1m | governance storage collision
2022-07-03 | Crema Finance | approximately $8.8m | tick-account validation flaw
2022-06-08 | Osmosis | approximately $5m | liquidity-pool share calculation bug
2022-06-08 | Gym Network | approximately $2.1m | signature-validation flaw
2022-05-16 | Scream | approximately $35m bad debt | stablecoin price hardcoding or economic design
2022-05-09 | Fortress Protocol | approximately $3m | oracle plus governance manipulation
2022-04-30 | Saddle Finance | approximately $10m | swap-calculation exploit
2022-04-28 | Deus Finance, second 2022 incident | approximately $13.4m | oracle manipulation
2022-04-12 | Elephant Money | approximately $11.2m–$22.5m reported | economic or oracle exploit
2022-04-02 | Inverse Finance | approximately $15.6m | oracle manipulation
2022-03-23 | Cashio | approximately $52.8m | infinite mint
2022-03-15 | Deus Finance, first 2022 incident | approximately $3m | oracle manipulation
2022-03-12 | Paraluni | approximately $1.7m | fake-token reentrancy
2022-02-10 | Dego Finance | approximately $10m | multichain private-key compromise
2022-02-05 | Meter Passport bridge | approximately $4.4m | fake-deposit or bridge-mint flaw
2022-02-02 | Wormhole | approximately $326m | guardian-signature verification flaw
2022-01-17 | Crypto.com | approximately $34m | 2FA or custody compromise
2022-01-10 | Lympo | approximately $18.7m | hot-wallet compromise

2021

2021-12-21–2021-07-10 

2021-12-21 | Bent Finance | approximately $1.75m | reward-balance exploit
2021-12-21 | Visor Finance | approximately $8.2m | staking-contract exploit
2021-12-18 | Grim Finance | approximately $30m | reentrancy
2021-12-13 | Vulcan Forged | approximately $140m | platform wallet-key compromise
2021-12-11 | AscendEX | approximately $77.7m | hot-wallet or signing-infrastructure compromise
2021-12-08 | PIZZA / eCurve | approximately $5m | integer-overflow or infinite LP mint
2021-12-04 | BitMart | approximately $200m–$225m | hot-wallet private-key compromise
2021-11-30 | MonoX Finance | approximately $31m | price or accounting flaw
2021-11-05 | bZx | approximately $55m | developer seed or private-key compromise
2021-10-30 | BXH | approximately $139m | key compromise
2021-10-14 | Indexed Finance | approximately $16m | pool manipulation
2021-09-20 | Vee Finance | approximately $35m | oracle or price manipulation
2021-09-19 | pNetwork | approximately $12.7m | private-key or bridge compromise
2021-08-29 | Bilaxy | approximately $21.7m | hot-wallet compromise
2021-08-19 | Liquid Global | approximately $91m–$97m | hot-wallet compromise
2021-08-12 | DAO Maker | approximately $7m | access-control compromise
2021-08-10 | Punk Protocol | approximately $8.9m | contract exploit
2021-07-22 | THORChain | approximately $8m | router or contract exploit
2021-07-15 | THORChain | approximately $7.6m | Bifrost or contract exploit
2021-07-10 | ChainSwap | approximately $8m | bridge exploit
2021-07-10 | Anyswap | approximately $7.9m | MPC-key compromise; distinct from dataset’s later Multichain incidents

2021-06-23–2021-02-27 

2021-06-23 | Eleven Finance | approximately $4.5m | vault-share exploit
2021-06-22 | Haven Protocol exploit series | approximately $8.2m reported | miner, conversion or mint-validation flaws
2021-05-29 | Belt Finance | approximately $50m | vault price manipulation
2021-05-28 | BurgerSwap | approximately $7.2m | flash-loan or logic exploit
2021-05-20 | PancakeBunny | approximately $45m | oracle or price manipulation
2021-05-18 | Venus Protocol | approximately $200m bad debt | XVS price manipulation
2021-05-14 | flash.sx / Vaults.sx | approximately $11.7m–$13.4m | reentrancy
2021-05-12 | xToken | approximately $24.5m–$25m | oracle or path-validation flaws
2021-05-05 | Value DeFi vStake | approximately $6m–$10m | reinitialization or access-control flaw
2021-05-02 | Spartan Protocol | approximately $30.5m | liquidity-share calculation flaw
2021-04-28 | Uranium Finance | approximately $50m | decimal or arithmetic bug
2021-04-19 | EasyFi | approximately $59m–$80m reported | admin-key compromise
2021-03-14 | Roll | approximately $5.6m | hot-wallet or private-key compromise
2021-03-08 | DODO | approximately $3.8m | crowdpooling contract flaw
2021-03-05 | Paid Network | approximately $3m realized | unauthorized mint
2021-03-04 | Meerkat Finance | approximately $31m | malicious upgrade or rug
2021-02-27 | Furucombo | approximately $14m | proxy approval or arbitrary-call exploit
2021-02-13 | Alpha Homora v2 and Iron Bank | approximately $37.5m | share-accounting or rounding flaw in leveraged borrowing

2020

2020 candidates 

2020-12-28 | Cover Protocol | approximately $3m–$4m attacker profit; $9.4m impact | infinite mint
2020-12-17 | Warp Finance | approximately $7.7m–$7.8m | LP-collateral or oracle manipulation
2020-12-14 | Value DeFi MultiStables | approximately $6m | fake-token or invariant exploit
2020-11-21 | Pickle Finance | approximately $19.7m | malicious jar or missing whitelist
2020-11-17 | Origin Dollar | approximately $7m–$7.7m | reentrancy or rebasing-accounting exploit
2020-11-14 | Value DeFi | approximately $7m–$7.4m | flash-loan or oracle manipulation
2020-11-12 | Akropolis | approximately $2m | reentrancy or fake-token deposit
2020-11-06 | Cheese Bank | approximately $3.3m | oracle manipulation
2020-10-26 | Harvest Finance | approximately $24m | Curve price manipulation
2020-09-29 | Eminence | approximately $15m | unfinished-contract bonding-curve exploit; partial return
2020-09-26 | KuCoin | approximately $281m | hot-wallet-key compromise
2020-09-15 | bZx, third 2020 incident | approximately $8m | iToken duplication or key-logic exploit
2020-08-05 | Opyn | approximately $371k | options-token accounting flaw
2020-04-19 | Lendf.me | approximately $25m | ERC-777 reentrancy; funds returned
2020-04-18 | Uniswap imBTC pool | approximately $300k | ERC-777 reentrancy
2020-02-18 | bZx, second incident | approximately $645k | oracle manipulation
2020-02-15 | bZx, first incident | approximately $350k | flash-loan or oracle manipulation

2016

2016 candidates 

2016-06-17 | The DAO | approximately 3.64m ETH | recursive-call reentrancy in splitDAO

User-supplied L2 incident leads

> Normalized 2026-08-29; internal duplicates are collapsed and month-only dates retain their reported precision.

2026-08-23 | warp.green Chia–EVM bridge (Ethereum/Base) | approximately $93k USDC | Chialisp bug reportedly let worthless CAT tokens produce validator-signed messages redeemable for genuine USDC from EVM bridge contracts; non-EVM root cause needs classification
2026-08-08 | Oraichain EVM cross-chain transfer | at least 3.9m unauthorized ORAI | unauthorized-mint path reportedly routed ORAI to exchanges; exact EVM contract, gross mint and realized loss need reconstruction
2026-08 | Across Protocol Solana deployment to EVM destinations | approximately $4.5m gross fills; under $4m net | offchain reader reportedly accepted forged Solana deposit-like events, causing EVM relayer fills; EVM contracts were not compromised
2026-05 | Cellframe Bridge | at least approximately $2k illegal issuance; total unknown | unauthorized issuance is acknowledged but chain, vulnerable contract, total loss and EVM root cause remain unresolved
2026-04-22 | TimeBridge / TIME (Polygon to BNB Chain) | 519k TIME; approximately $872k notional | validator authorization for a Polygon burn was reportedly replayable against a different BNB Chain bridge because target-domain binding was insufficient
2026-03-13 | Messina Bridge / Opulous OPUL (Ethereum/Arbitrum/BNB Chain) | 474,976,619 OPUL | bridge/router emitter and same-chain checks reportedly let one Wormhole VAA recursively create new VAAs over approximately 143 rounds; USD loss needs valuation
2025-12-09 | thirdweb legacy Bridge contract | more than $30k USDC | obsolete proxy reportedly retained a transaction-ordering or authorization flaw after newer deployments were fixed, draining a wallet with unlimited approval
2025-08-10 | Symbiosis cross-chain swap infrastructure | approximately $5.27m attacker profit | destination parameters exposed by cross-chain initiation reportedly enabled deterministic sandwiching through 2025-10-10; classify as interop design/MEV
2025-08 | Edenlayer EDEN bridge deployment (Solana to Base) | realized loss unquantified | Base proxy reportedly launched with empty upgrade authorization, was taken over within three blocks, then received unrestricted minting logic nine days later
2024-04-23 | Magpie Protocol MagpieRouterV2 | approximately $129k from 221 wallets | fixed-position selector validation reportedly diverged from executed transfer parameters, exposing wallets with router approvals
2023-02-15 | Multichain / Anyswap V4 router second exploitation wave | 87 ETH; approximately $130k | later successful reuse of the January 2022 WETH permit-fallback flaw against stale approvals; distinct incident in the same vulnerability family
2022-11-03 | pNetwork pGALA bridge deployment (BNB Chain) | more than $1bn nominal mint; approximately $10.8m market impact | misconfigured token reportedly enabled takeover or unauthorized minting before a defensive mint and deprecation; isolate the initial attacker boundary
2022-10-11 | QANplatform QANX bridge (Ethereum/BNB Chain) | approximately $2m reported | bridge-wallet compromise and unauthorized issuance need classification between key compromise and EVM contract failure
2022-09-21 | BXH cross-chain bridge, separate 2022 incident | amount unresolved | compensation records identify bridge loss distinct from LP and flash-loan events; signing-key versus EVM-code cause needs reconstruction
2022-09-16 | OmniBridge replay on EthereumPoW | 200 ETHW | pre-fork bridge message reportedly replayed because a stored legacy source-chain identifier did not bind verification to execution CHAINID
2022-06-05 | Optimism / Wintermute counterfactual Safe takeover | 20m OP; approximately $30m gross | attacker replayed a pre-EIP-155 Safe factory deployment and obtained the undeployed Optimism address during 2022-06-05–08; most tokens were returned
2022-04-11 | Marvin Inu bridge (Ethereum/BNB Chain) | 110 ETH; approximately $350k | conflicting reports describe either a bridge-contract flaw or private-key compromise; withdrawal, mint and signer transactions need classification
2021-12-04 | Polygon PoS MRC20 genesis contract | 801,601 MATIC | malformed signatures recovered the zero address while transfer logic reportedly lacked balance checks; approximately 9.27bn MATIC was at risk before an emergency upgrade
2021-10-31 | Wrapped BANANO bridge (BNB Chain/Polygon) | 3,746,400 unbacked wBAN | chain-agnostic receipts and a shared signer reportedly allowed cross-chain replay, minting 577,400 wBAN on BNB Chain and 3,169,000 on Polygon through 2021-11-01
2021-06-29 | THORChain Bifrost Ethereum integration | approximately $140k | Bifrost reportedly treated an ERC-20 whose symbol was ETH as native ETH; root cause is offchain Bifrost parsing rather than EVM bridge code
2021-06 | Zapper deprecated Polygon Bridge Zap | approximately 25% of an undisclosed rescue amount temporarily captured | deprecated Zap reportedly accepted insufficiently validated calldata while retaining approval access; permanent loss and threshold eligibility are unresolved
2026-08-28 | Ajna | approximately $775k | Defimon alert https://x.com/DefimonAlerts/status/2093632180656263283; liquidation-accounting manipulation across syrupUSDC, wstETH, rETH, cbETH, WBTC, WETH/USDC and sDAI pools; discovery transaction 0x12dfde527ef62882bfabb64362c9ae0e6bfb628363bd298d0d0956c9a114e4f5
2026-09-24 | Payy | at least $1.918m USDC | accepted Ethereum withdrawal batches; executed Honk verifier lacks upstream small-subgroup boundary opening, causal attribution unresolved; https://github.com/AztecProtocol/aztec-packages/commit/58bf73a289f7da78c8920c9c73604a8e5d105025

PeckShield (https://twitter.com/peckshield/status/1444102942689148933), Quadriga Initiative (https://www.quadrigainitiative.com/hackfraudscam/autosharkfinanceswapminingvulnerability.php) and CoinDesk (https://www.coindesk.com/tech/2021/07/15/defi-yield-farming-aggregator-aperocket-suffers-126m-flash-loan-attack), retrieved 2026-11-30: legs found while resolving the BSC ApeRocket and October 2021 AutoShark leads

2021-10-02 | AutoShark FINS swap mining | approximately $581k (3.18M FINS sold for 1,388 BNB) | flash-loan wash trading through AutoShark swap mining reportedly earned more FINS rebate than it paid in fees; example tx 0x640ce34ce69ff5a034edc6df6e43fd80cc08d02a36d262e131d37ead990fff29; distinct from the 2021-10-29 JAWS minting incident
2021-07-14 | ApeRocket Polygon | share of the reported $1.26m two-chain total | Polygon leg of the ApeRocket flash-loan reward attack (flash-loaned AAVE into a Polygon vault) against vault code distinct from the BSC AutoCake vault; transactions not yet identified

Onchain review of incidents/56/0x8163738d6610ca32f048ee9d30f4aa1ffdb3ca1eddf95c0eba086c3e936199ed.json (BSC archive RPC and Etherscan v2 getsourcecode, retrieved 2026-11-30): earlier drain of the first 3913 deployment, a different contract and defect from the 2023-11-02 record

2023-10-15 | 3913 Token v1 | approximately $27k attacker profit in the first three transactions; 17 transactions in all | T3913 0x9cc5a958b78af1d2fa3966dd91194d6443a7e024: public pullOffer() sells the token's 9419 vault 0xde59191d5cf3459a3c7464c79595367863d0f4c7 for USDT and buys 3913 with amountOutMin 0, so attackers pump 3913 with flash-loaned USDT, call pullOffer() 126-257 times and sell back; BSC, first tx 0x327d17e2c92422b8731956eb48b6c588b6b906b9cd78e3e808eb8c5916f8cc2d (block 32610531, EOA 0x7cb74265), also 0xeb093fef715f2ec00ec03ccc0687a8933e58badde147eac569d0a5a67133c87c and 0x820c0a6fe70ca0e77507c9b2fbab96a16e504d6bb36edca97d8ce8a6a31a68d1 (EOA 0x9709d7bf), five more by these EOAs in blocks 32610588-32610598 and nine by 0xb29f18b8 in blocks 32618019-32618055; the 2023-11-01 redeployment 0xd74f28c6 removed pullOffer

Onchain review of incidents/56/0x2b0877b5495065e90d956e44ffde6aaee5e0fcf99dd3c86f5ff53e33774ea52d.json (BSC archive RPC, retrieved 2026-12-01): later drain by the same EOA against a different token and pair

2023-09-26 | KOT | ~$5.2k | Kub_Split attacker EOA 0x7ccf451d3c48c8bb747f42f29a0cde4209ff863e via new contract 0xa814ac3afddda37017db2698793725ac20d56da6 moved 113,537.02 KOT (0x0dd3c6b73749747a77d2f4b8646fd08f18ca65a6) from holder 0x43338fad6f8b5c3d769b32fd619ce1d670c9e50e into the KOT/BUSDT pair 0xbe3dd67c86354ec9d40d932d29556f4f220df149 and received 5,184.66 BUSDT; mechanism (allowance or KOT/helper defect) unresolved, BSC, tx 0x75277af87728cae1285cf92d7caaa81da40c692d6ec04c8e064c0f00a175cdb4

Onchain review of incidents/1/0xc27c3ec61c61309c9af35af062a834e0d6914f9352113617400577c0f2b0e9de.json (archive RPC eth_getLogs of every Aave ParaSwap repay and debt-swap adapter, retrieved 2026-12-01): same-day drains of adapter builds whose code differs from the V3 repay template, separate incidents not counted in that record

2024-08-28 | Aave V3 Ethereum ParaSwapDebtSwapAdapterV3GHO | approximately $8.46k | stale Augustus allowance from a mismatched buy swap spends residual adapter balances; adapter 0x8761e0370f94f68db8eaa731f4fc581f6ad0bd68 (12,173-byte runtime), first leg tx 0x857bbcd43535199b85d95148dce9e4e42aa1386b96640580e4c77e4db55c66a3, nine legs 2024-08-28 16:41-17:02 UTC plus 0xf3b51f16b5ee12b9d2e902a9871a9373bd8ad3abb779e0cca28549fe55280631 (2024-11-03)
2024-08-28 | Aave V2 ParaSwapRepayAdapter (Ethereum/Polygon/Avalanche) | approximately $13.35k | same stale Augustus allowance defect in the Solidity 0.6.12 V2 repay adapters 0x80aca0c645fedabaa20fd2bf0daf57885a309fe6 (Ethereum), 0xe84cf064a0a65290ae5673b500699f3753063936 (Polygon), 0x935b362ee3e1f342cc48118c528aabee5118f6e6 (Avalanche); earliest leg Polygon tx 0x8e8ce24fb69fdc39e84602d00dbdf885bf34594de348f39d1937ef0968e0a772 (2024-08-28 08:53 UTC); 15 legs; owner rescues to 0x57dc6c40 excluded
