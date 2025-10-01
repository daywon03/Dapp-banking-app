import { JsonRpcSigner } from "ethers"
import { createContext, FC, ReactNode, useContext, useEffect, useState } from "react"
import { SimpleBank, SimpleBank__factory } from "../../contracts"
import { BrowserProvider } from "ethers"
import SimpleBankJson from "../../contracts/contract-address.json"

// XRPL EVM Testnet network configuration
const XRPL_EVM_TESTNET = {
  chainIdDec: 1449000,
  chainIdHex: "0x161c28",
  chainName: "XRPL EVM Testnet",
  rpcUrls: ["https://rpc.testnet.xrplevm.org"],
  blockExplorerUrls: ["https://explorer.testnet.xrplevm.org"],
  nativeCurrency: { name: "tXRP", symbol: "tXRP", decimals: 18 },
}

async function ensureNetwork(ethereum: any) {
  const current: string = await ethereum.request({ method: "eth_chainId" })
  if (current?.toLowerCase() === XRPL_EVM_TESTNET.chainIdHex) return
  try {
    await ethereum.request({
      method: "wallet_switchEthereumChain",
      params: [{ chainId: XRPL_EVM_TESTNET.chainIdHex }],
    })
  } catch (switchErr: any) {
    if (switchErr?.code === 4902) {
      await ethereum.request({
        method: "wallet_addEthereumChain",
        params: [
          {
            chainId: XRPL_EVM_TESTNET.chainIdHex,
            chainName: XRPL_EVM_TESTNET.chainName,
            rpcUrls: XRPL_EVM_TESTNET.rpcUrls,
            blockExplorerUrls: XRPL_EVM_TESTNET.blockExplorerUrls,
            nativeCurrency: XRPL_EVM_TESTNET.nativeCurrency,
          },
        ],
      })
    } else {
      throw switchErr
    }
  }
}
export type Web3ContextApi = {
  account: string
  connectWallet: () => void
  contract: SimpleBank | null
  disconnect: () => void
  isOwner: boolean
  signer: JsonRpcSigner | null
}

const Web3Context = createContext<Web3ContextApi | null>(null)

type Props = {
  children: ReactNode
}

export const Web3Provider: FC<Props> = ({ children }) => {
  const [account, setAccount] = useState("")
  const [contract, setContract] = useState<SimpleBank | null>(null)
  const [signer, setSigner] = useState<JsonRpcSigner | null>(null)
  const [isOwner, setIsOwner] = useState(false)

  const { ethereum } = window

  const connectWallet = async () => {
    if (!ethereum) {
      console.error("MetaMask is not installed")
      return
    }

    // Ensure the wallet is on XRPL EVM Testnet
    await ensureNetwork(ethereum)

    // Initialize provider and signer
    const provider = new BrowserProvider(ethereum)
    const signer = await provider.getSigner()
    setSigner(signer as JsonRpcSigner)

    // Request accounts and set the first account
    const accounts: string[] = await ethereum.request({ method: "eth_requestAccounts" })
    const address = accounts[0]
    setAccount(address)

    // Connect contract with signer
    const simplebank = SimpleBank__factory.connect(SimpleBankJson.address, signer)
    setContract(simplebank)

    // Check if signer is owner
    const owner = await simplebank.owner()
    setIsOwner(owner == signer.address)
  }

  const disconnect = () => {
    setAccount("")
    setSigner(null)
    setContract(null)
  }

  useEffect(() => {
    if (!ethereum) return

    const onAccountsChanged = () => {
      disconnect()
      connectWallet()
    }

    const onChainChanged = async () => {
      try {
        await ensureNetwork(ethereum)
        disconnect()
        connectWallet()
      } catch {
        disconnect()
      }
    }

    ethereum.on("accountsChanged", onAccountsChanged)
    ethereum.on("chainChanged", onChainChanged)

    return () => {
      ethereum.removeListener("accountsChanged", onAccountsChanged)
      ethereum.removeListener("chainChanged", onChainChanged)
    }
  }, [ethereum])

  const value = {
    account,
    connectWallet,
    contract,
    disconnect,
    isOwner,
    signer,
  }

  return <Web3Context.Provider value={value}>{children}</Web3Context.Provider>
}

export const useWeb3 = () => {
  const context = useContext(Web3Context)
  if (!context) {
    throw new Error("useWeb3 must be used inside Web3Provider")
  }
  return context
}
