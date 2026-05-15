import React, { useState } from "react";
import { Link } from "react-router-dom";
import { isVideo } from "../../utils/utils";
import "./NFTCard.css";

const LISTING_URL =
  process.env.REACT_APP_LISTING_SERVICE || "http://localhost:4001";

const NFTCard = ({ item }) => {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  // Format date function
  const formatDate = (dateString) => {
    if (!dateString) return "Unknown";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  // Format price with ETH symbol
  const formatPrice = (price) => {
    if (!price && price !== 0) return "Not Listed";
    return `${price} ETH`;
  };

  // Get image URL
  const getImageUrl = () => {
    if (!item?.resource_url) return "/images/placeholder.png";
    return `${process.env.REACT_APP_IMAGE_URL || LISTING_URL}/images/${item.resource_url}`;
  };

  // Truncate text
  const truncateText = (text, maxLength = 30) => {
    if (!text) return "";
    return text.length > maxLength ? `${text.substring(0, maxLength)}...` : text;
  };

  if (!item) return null;

  return (
    <div className="nft-card">
      <div className="nft-card-inner">
        {/* Image Container */}
        <div className="nft-card-image-wrapper">
          <Link to={`/detail/${item._id}`} className="nft-card-image-link">
            {isVideo(item.resource_type) ? (
              <video
                className="nft-card-media"
                autoPlay
                loop
                muted
                playsInline
                onLoadedData={() => setImageLoaded(true)}
              >
                <source src={getImageUrl()} type={`video/${item.resource_type}`} />
                Your browser does not support the video tag.
              </video>
            ) : (
              <img
                src={getImageUrl()}
                alt={item.title || "NFT"}
                className={`nft-card-media ${imageLoaded ? "loaded" : ""}`}
                onLoad={() => setImageLoaded(true)}
                onError={() => setImageError(true)}
              />
            )}
            
            {/* Loading overlay */}
            {!imageLoaded && !imageError && (
              <div className="nft-card-loading">
                <div className="nft-card-spinner"></div>
              </div>
            )}

            {/* Hover Overlay */}
            <div className="nft-card-overlay">
              <button className="nft-card-view-btn">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M15 12C15 13.6569 13.6569 15 12 15C10.3431 15 9 13.6569 9 12C9 10.3431 10.3431 9 12 9C13.6569 9 15 10.3431 15 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M2 12C2 12 5 5 12 5C19 5 22 12 22 12C22 12 19 19 12 19C5 19 2 12 2 12Z"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                View Details
              </button>
            </div>

            {/* Blockchain Badge */}
            <div className="nft-card-blockchain-badge">
              <span className="blockchain-icon">◈</span>
              Substrate
            </div>

            {/* Royalties Badge */}
            {item.royalties && (
              <div className="nft-card-royalties-badge">
                {item.royalties}% Royalties
              </div>
            )}
          </Link>
        </div>

        {/* Card Content */}
        <div className="nft-card-content">
          {/* Title and Owner */}
          <div className="nft-card-header">
            <Link to={`/detail/${item._id}`} className="nft-card-title-link">
              <h3 className="nft-card-title" title={item.title}>
                {truncateText(item.title, 25)}
              </h3>
            </Link>
            
            {(item.owner_details?.user_name || item.user_name) && (
              <div className="nft-card-owner">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <circle cx="12" cy="8" r="4" stroke="currentColor" strokeWidth="2" />
                  <path
                    d="M4 20C4 16.6863 6.68629 14 10 14H14C17.3137 14 20 16.6863 20 20"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                </svg>
                <span>
                  {truncateText(
                    item.owner_details?.user_name || item.user_name,
                    15
                  )}
                </span>
              </div>
            )}
          </div>

          {/* Description */}
          {item.description && (
            <p className="nft-card-description">
              {truncateText(item.description, 60)}
            </p>
          )}

          {/* Price and Date */}
          <div className="nft-card-footer">
            <div className="nft-card-price-section">
              <span className="nft-card-price-label">Price</span>
              <div className="nft-card-price">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="eth-icon"
                >
                  <path
                    d="M12 2L4 12.5L12 17L20 12.5L12 2Z"
                    fill="currentColor"
                  />
                  <path
                    d="M12 18L4 13.5L12 22L20 13.5L12 18Z"
                    fill="currentColor"
                  />
                </svg>
                <span className="price-value">
                  {formatPrice(item.active_order?.price || item.price)}
                </span>
              </div>
            </div>

            <div className="nft-card-date">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <rect
                  x="3"
                  y="6"
                  width="18"
                  height="15"
                  rx="2"
                  stroke="currentColor"
                  strokeWidth="2"
                />
                <path d="M3 10H21" stroke="currentColor" strokeWidth="2" />
                <path d="M8 3V7" stroke="currentColor" strokeWidth="2" />
                <path d="M16 3V7" stroke="currentColor" strokeWidth="2" />
              </svg>
              <span className="date-text">
                {formatDate(item.timestamps?.created_At)}
              </span>
            </div>
          </div>

          {/* See Details Button */}
          <Link to={`/detail/${item._id}`} className="nft-card-details-btn">
            <span>See Details</span>
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 12H19M19 12L12 5M19 12L12 19"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default NFTCard;

