import { useState } from "react";
import { ConnectWallet, Web3Button, useContract } from "thirdweb";

const CONTRACT_ADDRESS = process.env.NEXT_PUBLIC_CONTRACT_ADDRESS;

export default function Home() {
  const [qty, setQty] = useState(1);
  const { contract } = useContract(CONTRACT_ADDRESS);

  return (
    <div style={{ minHeight: "100vh", padding: "40px", background: "linear-gradient(180deg, #ffe6f3, #ffffff)", fontFamily: "Inter" }}>
      <div style={{ maxWidth: 600, margin: "0 auto", textAlign: "center" }}>
        <h1 style={{ fontSize: 38, color: "#ff4fa3", fontWeight: 800 }}>Aira Chan — Mint NFT</h1>

        <ConnectWallet style={{ marginTop: 20, marginBottom: 20 }} />

        <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 20 }}>
          <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
          <div style={{ width: 40, textAlign: "center" }}>{qty}</div>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>

        <Web3Button
          contractAddress={CONTRACT_ADDRESS}
          action={async (contract) => {
            if (contract.erc721?.claim) {
              return await contract.erc721.claim(qty);
            }
            return await contract.call("claim", [qty]);
          }}
          style={{ 
            backgroundColor: "#ff4fa3",
            color: "white",
            padding: "12px 24px",
            borderRadius: 12,
            fontSize: 18
          }}
        >
          Mint {qty}
        </Web3Button>
      </div>
    </div>
  );
}
