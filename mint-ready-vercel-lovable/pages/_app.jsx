import '../styles/globals.css';
import { ThirdwebProvider } from "thirdweb";

export default function App({ Component, pageProps }) {
  const chainId = parseInt(process.env.NEXT_PUBLIC_CHAIN_ID || "8453");
  return (
    <ThirdwebProvider clientId={process.env.NEXT_PUBLIC_THIRDWEB_CLIENT_ID} activeChain={chainId}>
      <Component {...pageProps} />
    </ThirdwebProvider>
  );
}
