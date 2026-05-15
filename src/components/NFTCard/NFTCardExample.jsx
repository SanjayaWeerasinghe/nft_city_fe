import React from "react";
import NFTCard from "./NFTCard";
import "./NFTCard.css";

/**
 * Example Usage of NFTCard Component
 * 
 * This file demonstrates how to use the NFTCard component
 * in different scenarios (grid layout, single card, with data from API, etc.)
 */

const NFTCardExample = () => {
  // Sample data from your backend
  const sampleNFT = {
    _id: "69120e3ab0fb3d90090e787e",
    user_name: "rabazz",
    title: "Descorate",
    description:
      "roof pistol movie evil enter penalty hundred school valley affair pond term...",
    royalties: 10,
    price: 20,
    resource_url: "c5348bd140442bb44eab05680a7255bf.png",
    resource_type: "png",
    blockchain: "ethereum",
    timestamps: { created_At: "2025-11-10T16:09:30.784Z" },
    owner_details: { user_name: "rabazz" },
    active_order: { price: 20 },
  };

  // Multiple NFTs for grid display
  const nftCollection = [
    sampleNFT,
    { ...sampleNFT, _id: "2", title: "Cosmic Dreams", price: 15, royalties: 5 },
    { ...sampleNFT, _id: "3", title: "Digital Art #123", price: 8.5, royalties: 8 },
    { ...sampleNFT, _id: "4", title: "Abstract Vision", price: 30, royalties: 12 },
    { ...sampleNFT, _id: "5", title: "NFT Collection", price: 25, royalties: 10 },
    { ...sampleNFT, _id: "6", title: "Pixel Art Master", price: 18, royalties: 7 },
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center", marginTop: "40px", marginBottom: "20px" }}>
        NFT Marketplace - Premium Cards
      </h1>

      {/* Example 1: Single Card */}
      <section style={{ padding: "40px 20px", background: "#f5f5f5" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Single Card Display</h2>
        <div style={{ maxWidth: "360px", margin: "0 auto" }}>
          <NFTCard item={sampleNFT} />
        </div>
      </section>

      {/* Example 2: Grid Layout (Recommended for marketplace) */}
      <section style={{ padding: "40px 20px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>Grid Layout (Marketplace View)</h2>
        <div className="nft-card-grid">
          {nftCollection.map((nft) => (
            <NFTCard key={nft._id} item={nft} />
          ))}
        </div>
      </section>

      {/* Example 3: With API Data (Pseudo code) */}
      {/* 
      const YourMarketplaceComponent = () => {
        const [nfts, setNfts] = useState([]);
        
        useEffect(() => {
          // Fetch NFTs from your API
          fetch('YOUR_API_ENDPOINT/nfts')
            .then(res => res.json())
            .then(data => setNfts(data))
            .catch(err => console.error(err));
        }, []);
        
        return (
          <div className="nft-card-grid">
            {nfts.map(nft => (
              <NFTCard key={nft._id} item={nft} />
            ))}
          </div>
        );
      };
      */}

      {/* Example 4: Custom Grid with CSS Grid */}
      <section style={{ padding: "40px 20px", background: "#f5f5f5" }}>
        <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
          Custom Layout (2 Columns on Mobile, 4 on Desktop)
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "24px",
            maxWidth: "1400px",
            margin: "0 auto",
            padding: "0 20px",
          }}
        >
          {nftCollection.slice(0, 4).map((nft) => (
            <NFTCard key={nft._id} item={nft} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default NFTCardExample;

/**
 * INTEGRATION GUIDE
 * =================
 * 
 * 1. Replace your existing NFTItem component with NFTCard:
 *    
 *    // Old:
 *    import NFTItem from './components/Layouts/NFTItem/NFTItem';
 *    
 *    // New:
 *    import NFTCard from './components/NFTCard/NFTCard';
 * 
 * 
 * 2. Update your Home.jsx or any component displaying NFTs:
 *    
 *    <div className="nft-card-grid">
 *      {nftItems.map(item => (
 *        <NFTCard key={item._id} item={item} />
 *      ))}
 *    </div>
 * 
 * 
 * 3. For responsive grid layout, use the built-in .nft-card-grid class
 *    or create your own custom grid with CSS Grid or Flexbox.
 * 
 * 
 * 4. Dark Mode: The component automatically detects dark mode via:
 *    - prefers-color-scheme media query
 *    - body.dark-mode class
 *    - [data-theme="dark"] attribute
 * 
 * 
 * 5. Customization: You can customize colors by overriding CSS variables
 *    or modifying the NFTCard.css file directly.
 * 
 * 
 * 6. Glassmorphism Effect (Optional):
 *    Add "glass" class to enable glassmorphism style:
 *    
 *    <div className="nft-card">
 *      <div className="nft-card-inner glass">
 *        ...
 *      </div>
 *    </div>
 */

