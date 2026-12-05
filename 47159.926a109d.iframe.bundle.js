"use strict";(globalThis.webpackChunkmetamask_crx||=[]).push([[47159],{"./node_modules/@metamask/bridge-controller/dist/utils/metrics/constants.js"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{Qq:()=>UnifiedSwapBridgeEventName,fP:()=>MetricsSwapType,uc:()=>MetaMetricsSwapsEventSource});var UnifiedSwapBridgeEventName,BatchSellMetricsEventName,PollingStatus,AbortReason,MetaMetricsSwapsEventSource,BatchSellMetricsLocation,InputAmountPreset,MetricsActionType,MetricsSwapType;!function(UnifiedSwapBridgeEventName){UnifiedSwapBridgeEventName.ButtonClicked="Unified SwapBridge Button Clicked",UnifiedSwapBridgeEventName.PageViewed="Unified SwapBridge Page Viewed",UnifiedSwapBridgeEventName.InputChanged="Unified SwapBridge Input Changed",UnifiedSwapBridgeEventName.FiatCryptoToggleClicked="Unified SwapBridge Fiat Crypto Toggle Clicked",UnifiedSwapBridgeEventName.InputSourceDestinationSwitched="Unified SwapBridge Source Destination Switched",UnifiedSwapBridgeEventName.QuotesRequested="Unified SwapBridge Quotes Requested",UnifiedSwapBridgeEventName.QuotesReceived="Unified SwapBridge Quotes Received",UnifiedSwapBridgeEventName.QuotesError="Unified SwapBridge Quotes Error",UnifiedSwapBridgeEventName.Submitted="Unified SwapBridge Submitted",UnifiedSwapBridgeEventName.Completed="Unified SwapBridge Completed",UnifiedSwapBridgeEventName.Failed="Unified SwapBridge Failed",UnifiedSwapBridgeEventName.AllQuotesOpened="Unified SwapBridge All Quotes Opened",UnifiedSwapBridgeEventName.AllQuotesSorted="Unified SwapBridge All Quotes Sorted",UnifiedSwapBridgeEventName.QuoteSelected="Unified SwapBridge Quote Selected",UnifiedSwapBridgeEventName.AssetDetailTooltipClicked="Unified SwapBridge Asset Detail Tooltip Clicked",UnifiedSwapBridgeEventName.QuotesValidationFailed="Unified SwapBridge Quotes Failed Validation",UnifiedSwapBridgeEventName.StatusValidationFailed="Unified SwapBridge Status Failed Validation",UnifiedSwapBridgeEventName.AssetPickerOpened="Unified SwapBridge Asset Picker Opened",UnifiedSwapBridgeEventName.PollingStatusUpdated="Unified SwapBridge Polling Status Updated"}(UnifiedSwapBridgeEventName||(UnifiedSwapBridgeEventName={})),function(BatchSellMetricsEventName){BatchSellMetricsEventName.BatchSellTokenPageViewed="Batch Sell Token Page Viewed",BatchSellMetricsEventName.BatchSellTokenPageContinueClicked="Batch Sell Token Page Continue Clicked",BatchSellMetricsEventName.BatchSellQuotePageViewed="Batch Sell Quote Page Viewed",BatchSellMetricsEventName.BatchSellQuotePageReviewClicked="Batch Sell Quote Page Review Clicked",BatchSellMetricsEventName.BatchSellReviewModalSubmitted="Batch Sell Review Modal Submitted"}(BatchSellMetricsEventName||(BatchSellMetricsEventName={})),function(PollingStatus){PollingStatus.MaxPollingReached="max_polling_reached",PollingStatus.InvalidTransactionHash="invalid_transaction_hash",PollingStatus.ManuallyRestarted="manually_restarted"}(PollingStatus||(PollingStatus={})),function(AbortReason){AbortReason.NewQuoteRequest="New Quote Request",AbortReason.QuoteRequestUpdated="Quote Request Updated",AbortReason.ResetState="Reset controller state",AbortReason.TransactionSubmitted="Transaction submitted",AbortReason.GaslessTxBatchFetched="Gasless transaction batch fetched"}(AbortReason||(AbortReason={})),function(MetaMetricsSwapsEventSource){MetaMetricsSwapsEventSource.ActivityDetails="Activity Details",MetaMetricsSwapsEventSource.ActivityTabEmptyState="Activity Tab Empty State",MetaMetricsSwapsEventSource.BottomNavBar="Bottom Nav Bar",MetaMetricsSwapsEventSource.DeepLink="Deep Link",MetaMetricsSwapsEventSource.FollowTradingTokenScreen="Follow Trading Token Screen",MetaMetricsSwapsEventSource.FollowTradingFeedScreen="Follow Trading Feed Screen",MetaMetricsSwapsEventSource.MainView="Main View",MetaMetricsSwapsEventSource.OnboardingChecklist="Onboarding Checklist",MetaMetricsSwapsEventSource.Rewards="Rewards",MetaMetricsSwapsEventSource.TokenView="Token View",MetaMetricsSwapsEventSource.TransactionDetails="Transaction Details",MetaMetricsSwapsEventSource.TransactionShield="Transaction Shield",MetaMetricsSwapsEventSource.TrendingExplore="Trending Explore",MetaMetricsSwapsEventSource.Unknown="Unknown",MetaMetricsSwapsEventSource.XWidget="x_widget"}(MetaMetricsSwapsEventSource||(MetaMetricsSwapsEventSource={})),function(BatchSellMetricsLocation){BatchSellMetricsLocation.TradeMenu="trade_menu",BatchSellMetricsLocation.Deeplink="deeplink",BatchSellMetricsLocation.AssetPicker="asset_picker",BatchSellMetricsLocation.Unknown="Unknown"}(BatchSellMetricsLocation||(BatchSellMetricsLocation={})),function(InputAmountPreset){InputAmountPreset.PERCENT_25="25%",InputAmountPreset.PERCENT_50="50%",InputAmountPreset.PERCENT_75="75%",InputAmountPreset.PERCENT_90="90%",InputAmountPreset.MAX="MAX"}(InputAmountPreset||(InputAmountPreset={})),function(MetricsActionType){MetricsActionType.CROSSCHAIN_V1="crosschain-v1",MetricsActionType.SWAPBRIDGE_V1="swapbridge-v1"}(MetricsActionType||(MetricsActionType={})),function(MetricsSwapType){MetricsSwapType.SINGLE="single_chain",MetricsSwapType.CROSSCHAIN="crosschain"}(MetricsSwapType||(MetricsSwapType={}));var FailurePhase,SwapBridgeErrorCode;!function(FailurePhase){FailurePhase.Quote="quote",FailurePhase.Broadcast="broadcast",FailurePhase.SourceExecution="source_execution",FailurePhase.DestinationExecution="destination_execution",FailurePhase.Poll="poll",FailurePhase.Unknown="unknown",FailurePhase.WithdrawExecution="withdraw_execution",FailurePhase.DepositExecution="deposit_execution"}(FailurePhase||(FailurePhase={})),function(SwapBridgeErrorCode){SwapBridgeErrorCode.QuoteFetchFailed="quote_fetch_failed",SwapBridgeErrorCode.MissingErrorObject="missing_error_object",SwapBridgeErrorCode.NonErrorRejection="non_error_rejection",SwapBridgeErrorCode.StatusFailedWithoutReason="status_failed_without_reason",SwapBridgeErrorCode.Unknown="unknown"}(SwapBridgeErrorCode||(SwapBridgeErrorCode={}))},"./node_modules/@metamask/bridge-controller/dist/utils/quote-warnings/insufficient-gas-for-quote.js"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{h:()=>hasSufficientGasForQuote});var bridge=__webpack_require__("./node_modules/@metamask/bridge-controller/dist/utils/bridge.js"),number_formatters=__webpack_require__("./node_modules/@metamask/bridge-controller/dist/utils/number-formatters.js"),bignumber=__webpack_require__("./node_modules/@metamask/bridge-controller/node_modules/bignumber.js/bignumber.mjs"),assets=__webpack_require__("./node_modules/@metamask/bridge-controller/dist/utils/assets.js");const hasSufficientGasForQuote=({balances,quote,minimumBalance,ignoreGasLessFlags=!1})=>{const{feeData,src,gasIncluded,gasIncluded7702,gasSponsored}=quote;if(Boolean(gasIncluded||gasSponsored||gasIncluded7702)&&!ignoreGasLessFlags)return!0;return((balances,totalFees)=>0===totalFees.length||totalFees.every(fee=>{if(!fee.normalizedAmount)return!0;const balanceKey=Object.keys(balances).find(assetId=>(0,assets.Iz)(assetId,fee.asset?.assetId)),balance=balances[balanceKey];return!!balance&&new bignumber.g(balance).gte(fee.normalizedAmount)}))(balances,(0,number_formatters.NI)(feeData?.network,feeData?.relayer,(0,bridge.c2)(src?.asset?.assetId)?[src]:void 0,minimumBalance?[minimumBalance]:void 0))}},"./node_modules/@metamask/bridge-controller/dist/utils/quote-warnings/network-fee-unavailable.js"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var bignumber_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/@metamask/bridge-controller/node_modules/bignumber.js/bignumber.mjs"),_number_formatters_js__WEBPACK_IMPORTED_MODULE_1__=__webpack_require__("./node_modules/@metamask/bridge-controller/dist/utils/number-formatters.js");__webpack_require__.d(__webpack_exports__,["j",0,quote=>{const{gasIncluded,gasSponsored,gasIncluded7702}=quote;if(Boolean(gasIncluded||gasSponsored||gasIncluded7702))return!0;const totalNetworkFee=(0,_number_formatters_js__WEBPACK_IMPORTED_MODULE_1__.tQ)(quote.feeData?.network,quote.feeData?.relayer),totalNetworkFeeAmount=[totalNetworkFee?.valueInCurrency,totalNetworkFee?.normalizedAmount,totalNetworkFee?.amount,totalNetworkFee?.usd].find(amount=>amount&&"0"!==amount);return Boolean(totalNetworkFeeAmount&&new bignumber_js__WEBPACK_IMPORTED_MODULE_0__.g(totalNetworkFeeAmount).gt(0))}])},"./node_modules/@metamask/bridge-controller/dist/validators/quote-request.js"(__unused_webpack_module,__webpack_exports__,__webpack_require__){var _utils_bridge_js__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/@metamask/bridge-controller/dist/utils/bridge.js");const isValidQuoteRequest=(partialRequest,requireAmount=!0)=>{const stringFields=["srcTokenAddress","destTokenAddress","srcChainId","destChainId","walletAddress"];if(requireAmount&&stringFields.push("srcTokenAmount"),partialRequest.destChainId&&partialRequest.srcChainId&&partialRequest.destChainId!==partialRequest.srcChainId&&((0,_utils_bridge_js__WEBPACK_IMPORTED_MODULE_0__.YO)(partialRequest.destChainId)||(0,_utils_bridge_js__WEBPACK_IMPORTED_MODULE_0__.YO)(partialRequest.srcChainId))&&(stringFields.push("destWalletAddress"),!partialRequest.destWalletAddress))return!1;const numberFields=[];return void 0!==partialRequest.slippage&&numberFields.push("slippage"),stringFields.every(field=>field in partialRequest&&"string"==typeof partialRequest[field]&&void 0!==partialRequest[field]&&""!==partialRequest[field]&&null!==partialRequest[field])&&numberFields.every(field=>field in partialRequest&&"number"==typeof partialRequest[field]&&void 0!==partialRequest[field]&&!isNaN(Number(partialRequest[field]))&&null!==partialRequest[field])&&(!requireAmount||Boolean((partialRequest.srcTokenAmount??"").match(/^[1-9]\d*$/u)))};__webpack_require__.d(__webpack_exports__,["A",0,isValidQuoteRequest])},"./node_modules/@metamask/bridge-controller/dist/validators/quote-stream-complete.js"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{cX:()=>QuoteStreamCompleteReason});var QuoteStreamCompleteReason,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__=__webpack_require__("./node_modules/@metamask/superstruct/dist/structs/types.mjs");!function(QuoteStreamCompleteReason){QuoteStreamCompleteReason.RETRY="RETRY",QuoteStreamCompleteReason.AMOUNT_TOO_HIGH="AMOUNT_TOO_HIGH",QuoteStreamCompleteReason.AMOUNT_TOO_LOW="AMOUNT_TOO_LOW",QuoteStreamCompleteReason.SLIPPAGE_TOO_HIGH="SLIPPAGE_TOO_HIGH",QuoteStreamCompleteReason.SLIPPAGE_TOO_LOW="SLIPPAGE_TOO_LOW",QuoteStreamCompleteReason.TOKEN_NOT_SUPPORTED="TOKEN_NOT_SUPPORTED",QuoteStreamCompleteReason.RWA_GEO_RESTRICTED="RWA_GEO_RESTRICTED",QuoteStreamCompleteReason.RWA_NATIVE_TOKEN_UNSUPPORTED="RWA_NATIVE_TOKEN_UNSUPPORTED",QuoteStreamCompleteReason.RWA_MARKET_UNAVAILABLE="RWA_MARKET_UNAVAILABLE"}(QuoteStreamCompleteReason||(QuoteStreamCompleteReason={}));(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.NW)({quoteCount:(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.ai)(),hasQuotes:(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.zM)(),reason:(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.lq)((0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.vP)(Object.values(QuoteStreamCompleteReason))),context:(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.lq)((0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.g1)((0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.Yj)(),(0,_metamask_superstruct__WEBPACK_IMPORTED_MODULE_0__.bz)()))})},"./node_modules/@metamask/design-system-react/dist/components/Tag/Tag.mjs"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{v:()=>Tag});var Tag_types=__webpack_require__("./node_modules/@metamask/design-system-shared/dist/types/Tag/Tag.types.mjs"),Icon_types=__webpack_require__("./node_modules/@metamask/design-system-shared/dist/types/Icon/Icon.types.mjs"),Text_types=__webpack_require__("./node_modules/@metamask/design-system-shared/dist/types/Text/Text.types.mjs"),Box_types=__webpack_require__("./node_modules/@metamask/design-system-shared/dist/types/Box/Box.types.mjs"),react=__webpack_require__("./node_modules/react/index.js"),tw_merge=__webpack_require__("./node_modules/@metamask/design-system-react/dist/utils/tw-merge.mjs"),Box=__webpack_require__("./node_modules/@metamask/design-system-react/dist/components/Box/Box.mjs"),Icon=__webpack_require__("./node_modules/@metamask/design-system-react/dist/components/Icon/Icon.mjs"),Text=__webpack_require__("./node_modules/@metamask/design-system-react/dist/components/Text/Text.mjs");const MAP_TAG_SEVERITY_BACKGROUND={[Tag_types.u.Neutral]:Box_types.v$.BackgroundMuted,[Tag_types.u.Success]:Box_types.v$.SuccessMuted,[Tag_types.u.Danger]:Box_types.v$.ErrorMuted,[Tag_types.u.Warning]:Box_types.v$.WarningMuted,[Tag_types.u.Info]:Box_types.v$.InfoMuted},MAP_TAG_SEVERITY_TEXT_COLOR={[Tag_types.u.Neutral]:Text_types.r7.TextAlternative,[Tag_types.u.Success]:Text_types.r7.SuccessDefault,[Tag_types.u.Danger]:Text_types.r7.ErrorDefault,[Tag_types.u.Warning]:Text_types.r7.WarningDefault,[Tag_types.u.Info]:Text_types.r7.InfoDefault},MAP_TAG_SEVERITY_ICON_COLOR={[Tag_types.u.Neutral]:Icon_types.Li.IconAlternative,[Tag_types.u.Success]:Icon_types.Li.SuccessDefault,[Tag_types.u.Danger]:Icon_types.Li.ErrorDefault,[Tag_types.u.Warning]:Icon_types.Li.WarningDefault,[Tag_types.u.Info]:Icon_types.Li.InfoDefault};const React=function $importDefault(module){return module?.__esModule?module.default:module}(react),Tag=(0,react.forwardRef)(({children,severity=Tag_types.u.Neutral,startIconName,startIconProps,startAccessory,endIconName,endIconProps,endAccessory,textProps,className,style,...props},ref)=>{const backgroundColor=MAP_TAG_SEVERITY_BACKGROUND[severity],textColor=MAP_TAG_SEVERITY_TEXT_COLOR[severity],iconColor=MAP_TAG_SEVERITY_ICON_COLOR[severity],finalStartIconName=startIconName??startIconProps?.name,finalEndIconName=endIconName??endIconProps?.name,resolvedStartAccessory=finalStartIconName?React.createElement(Icon.I,{name:finalStartIconName,color:iconColor,size:Icon_types.lK.Xs,className:"shrink-0",...startIconProps}):startAccessory??null,resolvedEndAccessory=finalEndIconName?React.createElement(Icon.I,{name:finalEndIconName,color:iconColor,size:Icon_types.lK.Xs,className:"shrink-0",...endIconProps}):endAccessory??null,content=(content=>"string"==typeof content||"number"==typeof content)(children)?React.createElement(Text.E,{variant:Text_types.J3.BodyXs,color:textColor,fontWeight:Text_types.IT.Medium,...textProps},children):children,mergedClassName=(0,tw_merge.Q)("inline-flex gap-0.5 self-start rounded-md",finalStartIconName?"pl-1":"pl-1.5",finalEndIconName?"pr-1":"pr-1.5",className);return React.createElement(Box.a,{ref,flexDirection:Box_types.uV.Row,alignItems:Box_types.RE.Center,backgroundColor,className:mergedClassName,style,...props},resolvedStartAccessory,content,resolvedEndAccessory)});Tag.displayName="Tag"},"./node_modules/@metamask/design-system-shared/dist/types/Tag/Tag.types.mjs"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,["u",0,{Neutral:"neutral",Success:"success",Danger:"danger",Warning:"warning",Info:"info"}])},"./node_modules/@metamask/etherscan-link/dist/account-link.js"(__unused_webpack_module,exports,__webpack_require__){var __importDefault=this&&this.__importDefault||function(mod){return mod&&mod.__esModule?mod:{default:mod}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.getAccountLink=exports.createCustomAccountLink=exports.createAccountLinkForChain=exports.createAccountLink=void 0;const helpers_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/helpers.js"),prefix_for_chain_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-chain.js")),prefix_for_network_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-network.js"));function createAccountLink(address,networkId){const prefix=prefix_for_network_1.default(networkId);return null===prefix?"":`https://${prefix}etherscan.io/address/${address}`}function createAccountLinkForChain(address,chainId){const prefix=prefix_for_chain_1.default(chainId);return null===prefix?"":`https://${prefix}etherscan.io/address/${address}`}function createCustomAccountLink(address,customNetworkUrl){return helpers_1.addPathToUrl(customNetworkUrl,"address",address)}exports.createAccountLink=createAccountLink,exports.createAccountLinkForChain=createAccountLinkForChain,exports.createCustomAccountLink=createCustomAccountLink,exports.getAccountLink=function getAccountLink(address,chainId,rpcPrefs={},networkId=""){return rpcPrefs.blockExplorerUrl?createCustomAccountLink(address,rpcPrefs.blockExplorerUrl):networkId?createAccountLink(address,networkId):createAccountLinkForChain(address,chainId)}},"./node_modules/@metamask/etherscan-link/dist/explorer-link.js"(__unused_webpack_module,exports,__webpack_require__){var __importDefault=this&&this.__importDefault||function(mod){return mod&&mod.__esModule?mod:{default:mod}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.getBlockExplorerLink=exports.createExplorerLinkForChain=exports.createExplorerLink=exports.createCustomExplorerLink=void 0;const helpers_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/helpers.js"),prefix_for_chain_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-chain.js")),prefix_for_network_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-network.js"));function createCustomExplorerLink(hash,customNetworkUrl){return helpers_1.addPathToUrl(customNetworkUrl,"tx",hash)}function createExplorerLink(hash,network){const prefix=prefix_for_network_1.default(network);return null===prefix?"":`https://${prefix}etherscan.io/tx/${hash}`}function createExplorerLinkForChain(hash,chainId){const prefix=prefix_for_chain_1.default(chainId);return null===prefix?"":`https://${prefix}etherscan.io/tx/${hash}`}exports.createCustomExplorerLink=createCustomExplorerLink,exports.createExplorerLink=createExplorerLink,exports.createExplorerLinkForChain=createExplorerLinkForChain,exports.getBlockExplorerLink=function getBlockExplorerLink(transaction,rpcPrefs={}){return rpcPrefs.blockExplorerUrl?createCustomExplorerLink(transaction.hash,rpcPrefs.blockExplorerUrl):transaction.chainId?createExplorerLinkForChain(transaction.hash,transaction.chainId):createExplorerLink(transaction.hash,transaction.metamaskNetworkId)}},"./node_modules/@metamask/etherscan-link/dist/helpers.js"(__unused_webpack_module,exports){exports.addPathToUrl=void 0,exports.addPathToUrl=(customNetworkUrl,linkType,suffixType)=>{const{username,password,protocol,host,pathname,search,hash}=new URL(customNetworkUrl),newPath=pathname.endsWith("/")?`${pathname}${linkType}/${suffixType}`:`${pathname}/${linkType}/${suffixType}`;return new URL(`${protocol}//${username?`${username}:${password}`:""}${host}${newPath}${search}${hash}`).toString()}},"./node_modules/@metamask/etherscan-link/dist/index.js"(module,__unused_webpack_exports,__webpack_require__){const account_link_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/account-link.js"),explorer_link_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/explorer-link.js"),token_tracker_link_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/token-tracker-link.js");module.exports={...void explorer_link_1.createExplorerLink,...void explorer_link_1.createCustomExplorerLink,...void explorer_link_1.createExplorerLinkForChain,...void account_link_1.createAccountLink,...void account_link_1.createCustomAccountLink,...void account_link_1.createAccountLinkForChain,...void token_tracker_link_1.createTokenTrackerLink,...void token_tracker_link_1.createCustomTokenTrackerLink,...void token_tracker_link_1.createTokenTrackerLinkForChain,R1:explorer_link_1.getBlockExplorerLink,WT:account_link_1.getAccountLink,GG:token_tracker_link_1.getTokenTrackerLink}},"./node_modules/@metamask/etherscan-link/dist/prefix-for-chain.js"(module){module.exports=function getPrefixForChain(chainId){let prefix;switch(chainId){case"0x1":prefix="";break;case"0x5":prefix="goerli.";break;case"0xaa36a7":prefix="sepolia.";break;default:prefix=null}return prefix}},"./node_modules/@metamask/etherscan-link/dist/prefix-for-network.js"(module){module.exports=function getPrefixForNetwork(networkId){let prefix;switch(parseInt(networkId)){case 1:prefix="";break;case 5:prefix="goerli.";break;case 11155111:prefix="sepolia.";break;default:prefix=null}return prefix}},"./node_modules/@metamask/etherscan-link/dist/token-tracker-link.js"(__unused_webpack_module,exports,__webpack_require__){var __importDefault=this&&this.__importDefault||function(mod){return mod&&mod.__esModule?mod:{default:mod}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.getTokenTrackerLink=exports.createTokenTrackerLinkForChain=exports.createCustomTokenTrackerLink=exports.createTokenTrackerLink=void 0;const helpers_1=__webpack_require__("./node_modules/@metamask/etherscan-link/dist/helpers.js"),prefix_for_chain_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-chain.js")),prefix_for_network_1=__importDefault(__webpack_require__("./node_modules/@metamask/etherscan-link/dist/prefix-for-network.js"));function createTokenTrackerLink(tokenAddress,networkId,holderAddress){const prefix=prefix_for_network_1.default(networkId);return null===prefix?"":`https://${prefix}etherscan.io/token/${tokenAddress}${holderAddress?`?a=${holderAddress}`:""}`}function createCustomTokenTrackerLink(tokenAddress,customNetworkUrl){return helpers_1.addPathToUrl(customNetworkUrl,"token",tokenAddress)}function createTokenTrackerLinkForChain(tokenAddress,chainId,holderAddress){const prefix=prefix_for_chain_1.default(chainId);return null===prefix?"":`https://${prefix}etherscan.io/token/${tokenAddress}${holderAddress?`?a=${holderAddress}`:""}`}exports.createTokenTrackerLink=createTokenTrackerLink,exports.createCustomTokenTrackerLink=createCustomTokenTrackerLink,exports.createTokenTrackerLinkForChain=createTokenTrackerLinkForChain,exports.getTokenTrackerLink=function getTokenTrackerLink(tokenAddress,chainId,networkId,holderAddress,rpcPrefs={}){return rpcPrefs.blockExplorerUrl?createCustomTokenTrackerLink(tokenAddress,rpcPrefs.blockExplorerUrl):networkId?createTokenTrackerLink(tokenAddress,networkId,holderAddress):createTokenTrackerLinkForChain(tokenAddress,chainId,holderAddress)}},"./node_modules/react-hot-toast/dist/index.mjs"(__unused_webpack_module,__webpack_exports__,__webpack_require__){__webpack_require__.d(__webpack_exports__,{oR:()=>dist_n});var react=__webpack_require__("./node_modules/react/index.js");let e={data:""},t=t=>{if("object"==typeof window){let e=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return e.nonce=window.__nonce__,e.parentNode||(t||document.head).appendChild(e),e.firstChild}return t||e},l=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,a=/\/\*[^]*?\*\/|  +/g,n=/\n+/g,o=(e,t)=>{let r="",l="",a="";for(let n in e){let c=e[n];"@"==n[0]?"i"==n[1]?r=n+" "+c+";":l+="f"==n[1]?o(c,n):n+"{"+o(c,"k"==n[1]?"":t)+"}":"object"==typeof c?l+=o(c,t?t.replace(/([^,])+/g,e=>n.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,t=>/&/.test(t)?t.replace(/&/g,e):e?e+" "+t:t)):n):null!=c&&(n=/^--/.test(n)?n:n.replace(/[A-Z]/g,"-$&").toLowerCase(),a+=o.p?o.p(n,c):n+":"+c+";")}return r+(t&&a?t+"{"+a+"}":a)+l},c={},s=e=>{if("object"==typeof e){let t="";for(let r in e)t+=r+s(e[r]);return t}return e},i=(e,t,r,i,p)=>{let u=s(e),d=c[u]||(c[u]=(e=>{let t=0,r=11;for(;t<e.length;)r=101*r+e.charCodeAt(t++)>>>0;return"go"+r})(u));if(!c[d]){let t=u!==e?e:(e=>{let t,r,o=[{}];for(;t=l.exec(e.replace(a,""));)t[4]?o.shift():t[3]?(r=t[3].replace(n," ").trim(),o.unshift(o[0][r]=o[0][r]||{})):o[0][t[1]]=t[2].replace(n," ").trim();return o[0]})(e);c[d]=o(p?{["@keyframes "+d]:t}:t,r?"":"."+d)}let f=r&&c.g?c.g:null;return r&&(c.g=c[d]),((e,t,r,l)=>{l?t.data=t.data.replace(l,e):-1===t.data.indexOf(e)&&(t.data=r?e+t.data:t.data+e)})(c[d],t,i,f),d};function u(e){let r=this||{},l=e.call?e(r.p):e;return i(l.unshift?l.raw?((e,t,r)=>e.reduce((e,l,a)=>{let n=t[a];if(n&&n.call){let e=n(r),t=e&&e.props&&e.props.className||/^go/.test(e)&&e;n=t?"."+t:e&&"object"==typeof e?e.props?"":o(e,""):!1===e?"":e}return e+l+(n??"")},""))(l,[].slice.call(arguments,1),r.p):l.reduce((e,t)=>Object.assign(e,t&&t.call?t(r.p):t),{}):l,t(r.target),r.g,r.o,r.k)}u.bind({g:1});let d,f,g,h=u.bind({k:1});function w(e,t){let r=this||{};return function(){let l=arguments;function a(n,o){let c=Object.assign({},n),s=c.className||a.className;r.p=Object.assign({theme:f&&f()},c),r.o=/ *go\d+/.test(s),c.className=u.apply(r,l)+(s?" "+s:""),t&&(c.ref=o);let i=e;return e[0]&&(i=c.as||e,delete c.as),g&&i[0]&&g(c),d(i,c)}return t?t(a):a}}var dist_h=(e,t)=>(e=>"function"==typeof e)(e)?e(t):e,W=(()=>{let e=0;return()=>(++e).toString()})(),E=(()=>{let e;return()=>{if(void 0===e&&typeof window<"u"){let t=matchMedia("(prefers-reduced-motion: reduce)");e=!t||t.matches}return e}})(),k="default",H=(e,t)=>{let{toastLimit:o}=e.settings;switch(t.type){case 0:return{...e,toasts:[t.toast,...e.toasts].slice(0,o)};case 1:return{...e,toasts:e.toasts.map(r=>r.id===t.toast.id?{...r,...t.toast}:r)};case 2:let{toast:s}=t;return H(e,{type:e.toasts.find(r=>r.id===s.id)?1:0,toast:s});case 3:let{toastId:a}=t;return{...e,toasts:e.toasts.map(r=>r.id===a||void 0===a?{...r,dismissed:!0,visible:!1}:r)};case 4:return void 0===t.toastId?{...e,toasts:[]}:{...e,toasts:e.toasts.filter(r=>r.id!==t.toastId)};case 5:return{...e,pausedAt:t.time};case 6:let i=t.time-(e.pausedAt||0);return{...e,pausedAt:void 0,toasts:e.toasts.map(r=>({...r,pauseDuration:r.pauseDuration+i}))}}},v=[],j={toasts:[],pausedAt:void 0,settings:{toastLimit:20}},dist_f={},Y=(e,t=k)=>{dist_f[t]=H(dist_f[t]||j,e),v.forEach(([o,s])=>{o===t&&s(dist_f[t])})},_=e=>Object.keys(dist_f).forEach(t=>Y(e,t)),S=(e=k)=>t=>{Y(t,e)},P=e=>(t,o)=>{let s=((e,t="blank",o)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:t,ariaProps:{role:"status","aria-live":"polite"},message:e,pauseDuration:0,...o,id:(null==o?void 0:o.id)||W()}))(t,e,o);return S(s.toasterId||(e=>Object.keys(dist_f).find(t=>dist_f[t].toasts.some(o=>o.id===e)))(s.id))({type:2,toast:s}),s.id},dist_n=(e,t)=>P("blank")(e,t);dist_n.error=P("error"),dist_n.success=P("success"),dist_n.loading=P("loading"),dist_n.custom=P("custom"),dist_n.dismiss=(e,t)=>{let o={type:3,toastId:e};t?S(t)(o):_(o)},dist_n.dismissAll=e=>dist_n.dismiss(void 0,e),dist_n.remove=(e,t)=>{let o={type:4,toastId:e};t?S(t)(o):_(o)},dist_n.removeAll=e=>dist_n.remove(void 0,e),dist_n.promise=(e,t,o)=>{let s=dist_n.loading(t.loading,{...o,...null==o?void 0:o.loading});return"function"==typeof e&&(e=e()),e.then(a=>{let i=t.success?dist_h(t.success,a):void 0;return i?dist_n.success(i,{id:s,...o,...null==o?void 0:o.success}):dist_n.dismiss(s),a}).catch(a=>{let i=t.error?dist_h(t.error,a):void 0;i?dist_n.error(i,{id:s,...o,...null==o?void 0:o.error}):dist_n.dismiss(s)}),e};var de=h`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,me=h`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,le=h`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,C=w("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${de} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${me} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${e=>e.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${le} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,Te=h`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,F=w("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${e=>e.secondary||"#e0e0e0"};
  border-right-color: ${e=>e.primary||"#616161"};
  animation: ${Te} 1s linear infinite;
`,ge=h`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,he=h`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,L=w("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${e=>e.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ge} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${he} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${e=>e.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,be=w("div")`
  position: absolute;
`,Se=w("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,Ae=h`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,Pe=w("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${Ae} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,$=({toast:e})=>{let{icon:t,type:o,iconTheme:s}=e;return void 0!==t?"string"==typeof t?react.createElement(Pe,null,t):t:"blank"===o?null:react.createElement(Se,null,react.createElement(F,{...s}),"loading"!==o&&react.createElement(be,null,"error"===o?react.createElement(C,{...s}):react.createElement(L,{...s})))},Re=e=>`\n0% {transform: translate3d(0,${-200*e}%,0) scale(.6); opacity:.5;}\n100% {transform: translate3d(0,0,0) scale(1); opacity:1;}\n`,Ee=e=>`\n0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}\n100% {transform: translate3d(0,${-150*e}%,-1px) scale(.6); opacity:0;}\n`,Oe=w("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,Ie=w("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`;react.memo(({toast:e,position:t,style:o,children:s})=>{let a=e.height?((e,t)=>{let s=e.includes("top")?1:-1,[a,i]=E()?["0%{opacity:0;} 100%{opacity:1;}","0%{opacity:1;} 100%{opacity:0;}"]:[Re(s),Ee(s)];return{animation:t?`${h(a)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${h(i)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}})(e.position||t||"top-center",e.visible):{opacity:0},i=react.createElement($,{toast:e}),r=react.createElement(Ie,{...e.ariaProps},dist_h(e.message,e));return react.createElement(Oe,{className:e.className,style:{...a,...o,...e.style}},"function"==typeof s?s({icon:i,message:r}):react.createElement(react.Fragment,null,i,r))});!function m(e,t,r,l){o.p=t,d=e,f=r,g=l}(react.createElement);u`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`}}]);
//# sourceMappingURL=47159.926a109d.iframe.bundle.js.map