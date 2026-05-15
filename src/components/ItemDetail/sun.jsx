import React, { Component, useEffect, useState } from "react";
import {
  analyzeMintingFlow,
  cancelOrderAPI,
  createOrder,
  finalizeAuctionAPI,
  getBidHistoriansAPI,
  getBidingStatusByTokenIdAPI,
  getNFTTokenDetailAPI,
  makeReactionApi,
  purchaseNFTToken,
} from "../../api/nft/nft";
import { updateHeartLikeAction } from "../../actions/home";
import { mnemonicValidate } from "@polkadot/util-crypto";
import { connect } from "react-redux";
import { Link, useParams } from "react-router-dom";
import ConfirmLogin from "../Layouts/ConfirmLogin/ConfirmLogin";
import { Keyring } from "@polkadot/api";
import moment from "moment";
import Countdown from "react-countdown";
import PlaceBid from "../Layouts/PlaceBid/PlaceBid";
import BidHistorianItem from "../Layouts/BidHistorianItem/BidHistorianItem";
import MessageBox from "../Layouts/MessageBox/MessageBox";
import BurnNFT from "../Layouts/BurnNFT/BurnNFT";
import { setSocialShareDetail } from "../../actions/shareSocial";
import InsufficientBalance from "../Layouts/InsufficientBalance/InsufficientBalance";
import EditNFT from "../Layouts/EditNFT/EditNFT";
import KycStatus from "../Layouts/KycStatus/KycStatus";
import TurnOnSale from "../Layouts/TurnOnSale/TurnOnSale";
import MissingMnemonics from "../Layouts/MissingMnemonics/MissingMnemonics";
import CryptoJS from "crypto-js";
import { setCypherSecret } from "../../actions/auth";
import ContinueWithPassword from "../Layouts/ContinueWithPassword/ContinueWithPassword";
import PaymentMethodSelection from "../Layouts/PaymentMethodSelection/PaymentMethodSelection";
import PayPalPaymentModal from "../Layouts/PayPalPaymentModal/PayPalPaymentModal";
import TransferNFT from "../Layouts/TransferNFT/TransferNFT";
import { errorMessageHandler, isVideo, onlyAdmins, parseQueryParamsToObject } from "../../utils/utils";
import GeneratePromoCode from "../Layouts/GeneratePromoCode/GeneratePromoCode";
import RedeemNFT from "../Layouts/RedeemNFT/RedeemNFT";
import FiatPaymentResponse from "../Layouts/FiatPaymentResponse/FiatPaymentResponse";
import $ from "jquery";
import SkeletonLoading from "../Layouts/SkeletonLoading/SkeletonLoading";
import TopUpBalance from "../Layouts/TopUpBalance/TopUpBalance";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { solid, regular } from "@fortawesome/fontawesome-svg-core/import.macro";
import CommentSection from "./CommentSection/CommentSection";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import Tooltip from "react-bootstrap/Tooltip";
import NftLikerListModal from "./NftLikerListModal";
import CommentInput from "./CommentSection/CommentInput/CommentInput";
import Heart from 'react-heart';

const ItemDetail = () => {

  const { id } = useParams();
  const [nftLoading, setNftLoading] = useState(true)
  const [nftLoadingError, setNftLoadingError] = useState("")
  const [nftDetailObject, setNftDetailObject] = useState({})









  useEffect(() => {
    getNftDetail()

  }, [])

  let getNftDetail = async () => {
    try {
      let { data } = await getNFTTokenDetailAPI(id)
      console.log("Nft detail", data.data)
      setNftDetailObject(data.data)
      setNftLoading(false)

    }
    catch (e) {
      console.log("weee", e)
      setNftLoading(false)
      setNftLoadingError(errorMessageHandler(e))

    }
  }

  console.log("iamge url",`${process.env.REACT_APP_IMAGE_URL}/images/${nftDetailObject?.resource_url}`)
  return (
    <main>
      <section id="ItemDetail" className={"pt-4 pt-lg-0"}>
        <div className="container-fluid ">
          <div
            className="row justify-content-lg-between justify-content-center gx-0"
            id="zIndexMob"
          >
            <div className="col-xxl-8 col-lg-4 col-md-6 mx-lg-auto mb-4 mb-lg-0 ItemBox d-flex justify-content-center align-items-center">
              {isVideo(nftDetailObject.resource_type) ? (
                <video
                  autoPlay
                  className="rounded Video loading Detail"
                  loop
                  muted
                >
                  <source
                    src={`${process.env.REACT_APP_IMAGE_URL}/images/${nftDetailObject.resource_url}`}
                    type="video/mp4"
                  />
                </video>
              ) : nftDetailObject?.resource_url ? (
                <img
                  loading="lazy"
                  src={`${process.env.REACT_APP_IMAGE_URL}/images/${nftDetailObject.resource_url}`}
                  alt={"dddd"}
                  className="img-fluid rounded loading Detail"
                />
              ) : (
                <SkeletonLoading className="img-fluid rounded Detail" />
              )}
            </div>
            <div className="col-xxl-4 col-lg-5 d-flex flex-column ItemBox">
              <div className="TabArea mb-auto pt-4 pe-4">
                <div className="d-flex justify-content-between">
                  <h2
                    title={nftDetailObject?.title}
                    className={"HeadingEllipsis"}
                    style={{ maxWidth: "80%" }}
                  >
                  
                    {nftDetailObject?.title || <SkeletonLoading />}
                  </h2>
                  <div className={"dropdown"}>
                    <button
                      title="Options"
                      className="btndoat"
                      type="button"
                      id="ProfileDropDownButton"
                      style={{ fontSize: "20px" }}
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                    >
                      ...
                    </button>
                    <div
                      className="dropdown-menu dropdown-menu-end pt-2"
                      aria-labelledby="ProfileDropDownButton"
                    >
                      <ul className="list-unstyled mb-0">
                        
                          
                            <React.Fragment>
                             
                              
                                  <li>
                                    <a
                                      onClick={() => {
                                        document
                                          .getElementById("editNFTBtn")
                                          .click();
                                      }}
                                      style={{ cursor: "pointer" }}
                                      className="dropdown-item"
                                    >
                                      Edit
                                    </a>
                                  </li>
                             
                             
                                  <li>
                                    <a
                                      onClick={() => {
                                        document
                                          .getElementById(
                                            "GeneratePromoCodeModalModalBtn"
                                          )
                                          .click();
                                      }}
                                      style={{ cursor: "pointer" }}
                                      className="dropdown-item"
                                    >
                                      Generate Promo Code
                                    </a>
                                  </li>
                               
                            
                                
                                  <li>
                                    <a
                                      onClick={() => {
                                        document
                                          .getElementById("burnNFTModalBtn")
                                          .click();
                                      }}
                                      style={{ cursor: "pointer" }}
                                      className="dropdown-item"
                                    >
                                      Burn NFT
                                    </a>
                                  </li>
                             
                            
                              
                              
                                  <li>
                                    <a href={"#TransferModal"} data-bs-toggle="modal" className="dropdown-item">Transfer</a>
                                  </li>
                               
                             
                           
                             
                                  <li>
                                    <a href={"#TransferModal"} data-bs-toggle="modal" className="dropdown-item">Transfer</a>
                                  </li>
                              
                            

                              {/* {on_sale === 1 && !is_equity && ( */}
                              <li>
                                <a
                                  onClick={() =>
                                    this.confirmMnemonics(
                                      false,
                                      false,
                                      false,
                                      true
                                    )
                                  }
                                  style={{ cursor: "pointer" }}
                                  className="dropdown-item"
                                >
                                  Cancel Order
                                </a>
                              </li>
                              {/* )} */}
                            </React.Fragment>
                         
                        <li>
                          <a
                            // onClick={(e) => {
                            //   this.props.setSocialShareDetail(
                            //     this.state.data
                            //   );
                            // }}
                            className="dropdown-item"
                            data-bs-toggle="modal"
                            href="#ShareModal"
                          >
                            Share
                          </a>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                {
                  nftDetailObject?.is_equity ? (
                    <p className="sale">
                      {/* Total equity ownership share value <strong>${price ? available_copies * price : <SkeletonLoading style={{ width: "20%" }} />}</strong> */}

                    </p>
                  ) : nftDetailObject?.type === "Fixed Price" ? (
                    <p className="sale">
                      On sale for{" "}
                      <span className="color-red">
                        {nftDetailObject?.price || <SkeletonLoading style={{ width: "20%" }} />}{" "}
                        NST
                      </span>{" "}
                      token id is <span className="color-red">{id}</span>

                    </p>
                  ) : nftDetailObject?.type === "Timed Auction" ? (
                    <p className="sale">
                      {nftDetailObject?.type}{" "}
                      <span className="color-red">{nftDetailObject?.minimum_bid} NST</span> token
                      id is {id}
                    </p>
                  ) : (
                    <p className="sale">
                      {nftDetailObject?.type}{" "}
                      <span className="color-red">
                        {nftDetailObject?.minimum_bid || nftDetailObject?.price || 0.001 || (
                          <SkeletonLoading style={{ width: "20%" }} />
                        )}{" "}
                        NST
                      </span>{" "}
                      token id is {id}
                    </p>
                  )}
                <p>
                  {nftDetailObject?.batch_no !== null && nftDetailObject?.is_business_multiple == 0 ? (
                    <React.Fragment>
                      <span
                        title="Multiple"
                        className="fas fa-align-center color-maroon"
                      ></span>
                      <b style={{ marginLeft: "5px" }}>
                        {nftDetailObject?.available_copies} copy available of {nftDetailObject?.no_of_copies}
                      </b>
                    </React.Fragment>
                  ) : nftDetailObject?.is_business_multiple == 1 ? (
                    <React.Fragment>
                      <span
                        title="Business NFT"
                        className="fas fa-align-justify color-green"
                      ></span>
                      <b style={{ marginLeft: "5px" }}>
                        {nftDetailObject?.available_copies} copy available of {nftDetailObject?.no_of_copies}
                      </b>
                    </React.Fragment>
                  ) : nftDetailObject?.is_equity === 0 ? (
                    <React.Fragment>
                      <span
                        title="Single"
                        className="fas fa-dice-one color-grey"
                      ></span>
                      <i class="fas fa-sharp fa-solid fa-sparkles"></i>
                    </React.Fragment>
                  ) : (
                    <React.Fragment>
                      <span color="#e6c45a" title="Equity" className="fas fa-star"></span>
                      <b style={{ marginLeft: "5px" }}>
                        {nftDetailObject?.available_copies} equity ownership shares allocated out of {nftDetailObject?.no_of_copies}
                      </b>
                    </React.Fragment>
                  )}
                </p>
                <p className="sale">{nftDetailObject?.description || <SkeletonLoading />}</p>
                <div className="row">
                  <div className="col-sm-6 mb-4">
                    <label className="form-label CeraBold d-block">
                      Creator{" "}
                      <small className="GreyColor">
                        {nftDetailObject?.royalties || 0}% royality
                      </small>
                    </label>
                    <Link
                      to={`/profile/${nftDetailObject?.creator?.user_name}`}
                      className="d-flex align-items-center"
                    >
                      <img
                        // src={
                        //   creator?.profile_image
                        //     ? `${REACT_APP_PROFILE_SERVICE}/v1/profile/image/${creator?.user_name}`
                        //     : "/images/user.png"
                        // }
                        alt={nftDetailObject?.creator?.user_name}
                        className="img-fluid ImgProfile me-2"
                        style={{ width: 40, height: 40 }}
                      />
                      <a
                        href="#"
                        className="form-label CeraBold BlackColor text-uppercase break-all Fsize_16"
                      >
                        {nftDetailObject?.creator?.display_name || nftDetailObject?.creator?.user_name || (
                          <SkeletonLoading />
                        )}
                      </a>
                    </Link>
                  </div>
                  <div className="col-sm-6 mb-4">
                    <label className="form-label CeraBold d-block">
                      Owner
                    </label>
                    <Link
                      to={`/profile/${nftDetailObject?.user_name}`}
                      className="d-flex align-items-center"
                    >
                      <img
                        // src={
                        //   profile_image
                        //     ? `${REACT_APP_PROFILE_SERVICE}/v1/profile/image/${user_name}`
                        //     : "/images/user.png"
                        // }
                        alt={nftDetailObject?.user_name}
                        className="img-fluid ImgProfile me-2"
                        style={{ width: 40, height: 40 }}
                      />
                      <a
                        href="#"
                        className="form-label CeraBold BlackColor text-uppercase break-all Fsize_16"
                      >
                        {nftDetailObject?.display_name || nftDetailObject?.user_name}
                      </a>
                    </Link>
                  </div>
                </div>
                <div className=" d-flex align-items-center mb-2 ">

                  <Heart animationDuration={0.20} animationTrigger="both" style={{
                    marginLeft: '2px',
                    //   cursor: this.props.isLoggedIn ? 'pointer' : '', 
                    width: '24px',
                    // stroke: !this.state.is_liked && this.props.theme === 'dark' ? 'white' : 'black'
                  }}
                  //  isActive={this.state.is_liked} 
                  // onClick={() => this.makeReaction()}

                  />

                  <OverlayTrigger
                    placement="bottom"
                    overlay={(props) => (
                      <Tooltip {...props}>
                        {/* {this.state.reactions?.map((item) => (
                          <div className="text-start Fsize_11 WhiteColor">
                            {nftDetailObject?.item.user_name}
                          </div>
                        ))} */}

                        {/* {this.state.total_count > 10 && (
                          <div className="text-start Fsize_11 WhiteColor">
                            and{" "}
                            {this.state.total_count -
                              this.state.reactions?.length}{" "}
                            more ...
                          </div>
                        )} */}
                      </Tooltip>
                    )}
                  >
                    <div
                      className="mx-1 likes-nft" onClick={() => { document.getElementById('likerListModalBtn').click(); }}>
                      {/* {(this.state.total_count ?? -1) > 0 ? new Intl.NumberFormat("en-US", { maximumFractionDigits: 1, notation: "compact", compactDisplay: "short", }).format(this.state.total_count) + (this.state.total_count === 1 ? " Like" : " Likes") : ""}
                    */}
                    </div>
                  </OverlayTrigger>
                </div>
                <div className="w-100 ">
                  <ul
                    className="nav nav-tabs BorderBottom mb-4"
                    id="myTab"
                    role="tablist"
                  >
                    <li className="nav-item" role="presentation">
                      <button
                        className={`nav-link active`}
                       // onClick={() => this.setSelectedTab(0)}
                        id="Comments-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#Reviews"
                        type="button"
                        role="tab"
                        aria-controls="Reviews"
                        aria-selected="true"
                      >
                        Reviews
                      </button>
                    </li>
                    <li className="nav-item" role="presentation">
                      <button
                        className={`nav-link`}
                      //  onClick={() => this.setSelectedTab(1)}
                        id="Details-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#Details"
                        type="button"
                        role="tab"
                        aria-controls="Details"
                        aria-selected="false"
                      >
                        Owners
                      </button>
                    </li>
                    <li className={`nav-item ${nftDetailObject?.is_equity ? 'd-none' : ''}`} role="presentation">
                      <button
                        className={`nav-link`}
                       // onClick={() => this.setSelectedTab(2)}
                        id="Bids-tab"
                        data-bs-toggle="tab"
                        data-bs-target="#Bids"
                        type="button"
                        role="tab"
                        aria-controls="Bids"
                        aria-selected="false"
                      >
                        Bids{" "}
                        {/* {this.state.bid_historians.isLoading && (
                          <i className="fas fa-asterisk fa-spin text-center" />
                        )} */}
                      </button>
                    </li>
                  </ul>
                  <div className="tab-content px-3 " id="myTabContent">
                    <div
                      className="tab-pane fade show active"
                      id="Reviews"
                      role="tabpanel"
                      aria-labelledby="Comment-tab"
                    >
                      {/* <CommentSection
                        ref={this.commentSectionRef}
                        nftID={this.state.data.id ?? null}
                        userToken={this.props.token}
                      /> */}
                    </div>

                    <div
                      className="tab-pane fade show"
                      id="Details"
                      role="tabpanel"
                      aria-labelledby="Details-tab"
                    >
                      <div className="row">
                        {nftDetailObject?.historian &&
                          nftDetailObject?.historian.map((holder) => (
                            <Link
                              to={`/profile/${holder.user_name}`}
                              className="d-flex align-items-center mb-3"
                            >
                              <img
                                // src={
                                //   holder.profile_image
                                //     ? `${REACT_APP_PROFILE_SERVICE}/v1/profile/image/${holder.user_name}`
                                //     : "/images/user.png"
                                // }
                                alt="Image"
                                className="img-fluid ImgProfile me-2"
                              />
                              <div className="">
                                <a
                                  href="#"
                                  className="form-label CeraBold BlackColor text-uppercase Fsize_16"
                                >
                                  {nftDetailObject?.holder.display_name || nftDetailObject?.holder.user_name}
                                  <strong>
                                    {" - "}
                                    {holder.holder_type}
                                  </strong>
                                </a>
                                <span className="d-block WhiteForDarkMode">
                                  {/* {new Date(
                                    holder.create_time
                                  ).toDateString()} */}
                                </span>
                              </div>
                            </Link>
                          ))}
                      </div>
                    </div>

                    <div
                      className="tab-pane fade"
                      id="Bids"
                      role="tabpanel"
                      aria-labelledby="Bids-tab"
                    >
                      {/* {this.state.bid_historians.list.map((prop) => (
                        <BidHistorianItem prop={prop} />
                      ))} */}
                      {/* {!this.state.bid_historians.isLoading &&
                        this.state.bid_historians.list.length === 0 && (
                          <label className="text-secondary text-center w-100">
                            No recent bids found!
                          </label>
                        )} */}
                    </div>
                    <div
                      className="tab-pane fade"
                      id="History"
                      role="tabpanel"
                      aria-labelledby="History-tab"
                    >
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src="images/img-nft-detail.png"
                          alt="Image"
                          className="img-fluid ImgProfile me-2"
                        />
                        <div className="">
                          <a
                            href="#"
                            className="form-label CeraBold BlackColor text-uppercase Fsize_16"
                          >
                            {" "}
                            0.02 wETH by Crypto Sonson
                          </a>
                          <span className="d-block">8/12/2021, 10:42 AM</span>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src="images/img-nft-detail.png"
                          alt="Image"
                          className="img-fluid ImgProfile me-2"
                        />
                        <div className="">
                          <a
                            href="#"
                            className="form-label CeraBold BlackColor text-uppercase Fsize_16"
                          >
                            {" "}
                            0.01 wETH by AEQEA
                          </a>
                          <span className="d-block">8/8/2021, 9:38 AM</span>
                        </div>
                      </div>
                      <div className="d-flex align-items-center mb-3">
                        <img
                          src="images/img-nft-detail.png"
                          alt="Image"
                          className="img-fluid ImgProfile me-2"
                        />
                        <div className="">
                          <a
                            href="#"
                            className="form-label CeraBold BlackColor text-uppercase Fsize_16"
                          >
                            {" "}
                            0.01 wETH by AEQEA
                          </a>
                          <span className="d-block">8/8/2021, 9:38 AM</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="positoin-relative sticky-bottom">
                {/* {this.state.selectedTab === 0 && (
                  <CommentInput
                    userName={this.props.currentUser.user_name}
                    nftID={this.state.data.id ?? null}
                    userToken={this.props.token}
                    commentAddCallback={(commntAdded) => this.commentSectionRef.current.addNewlyAddedComment(commntAdded)}
                  />
                )} */}

                <div className="ItemButtons positoin-relative p-4">
                  <div className="row align-items-center">
                    <div
                      className={`col-6 text-center ${nftDetailObject?.is_burned === 1 && nftDetailObject?.is_burned !== undefined
                        ? "d-none"
                        : ""
                        }`}
                    >
                      {/* {user_name === this.props.currentUser.user_name ? (
                        <React.Fragment>
                          {!on_sale &&
                            available_copies !== 0 &&
                            is_business_multiple === 0 ? (
                            <button
                              style={{ width: "100%" }}
                              className="btn BtnBlack py-2 px-4 mb-2 mb-sm-0"
                              onClick={() =>
                                this.confirmMnemonics(false, true)
                              }
                            >
                              Turn on for Sale
                            </button>
                          ) : (
                            user_name !==
                            this.props.currentUser.user_name && (
                              <label className="text-center ft-14 w-100">
                                You can Radeem this NFT in future. The feature
                                is under contruction.{" "}
                              </label>
                            )
                          )}
                        </React.Fragment>
                      ) : (
                        ""
                      )} */}
                      {/* {on_sale === 1 &&
                        user_name !== this.props.currentUser.user_name &&
                        type === "Fixed Price" &&
                        nft_minted_hash !== null ? (
                        <button
                          style={{
                            display: this.state.success ? "none" : "",
                          }}
                          disabled={price === undefined || isPurchasing}
                          type="button"
                          onClick={() => this.confirmMnemonics()}
                          className="btn BtnBlack py-2 px-4 mb-2 mb-sm-0 w-100"
                        >
                          {!isPurchasing ? (
                            <React.Fragment>
                              Buy for{" "}
                              {price || (
                                <SkeletonLoading style={{ width: "10%" }} />
                              )}{" "}
                              NST
                            </React.Fragment>
                          ) : (
                            !isError && (
                              <React.Fragment>
                                Purchasing{" "}
                                {<span className="fas fa-asterisk fa-spin" />}{" "}
                              </React.Fragment>
                            )
                          )}
                        </button>
                      ) : type === "Redemption" &&
                        on_sale === 1 &&
                        user_name !== this.props.currentUser.user_name ? (
                        <React.Fragment>
                          <button
                            onClick={() => {
                              document
                                .getElementById(
                                  "redeemPromoCodeModalModalBtn"
                                )
                                .click();
                            }}
                            disabled={this.state.isLoading}
                            className="btn BtnBlack py-2 px-4 mb-2 mb-sm-0 w-100"
                            style={{ fontSize: "13px !important" }}
                          >
                            Redeem{" "}
                          </button>
                        </React.Fragment>
                      ) : type != "Fixed Price" &&
                        type != "Redemption" &&
                        on_sale == 1 &&
                        new Date().getTime() >
                        new Date(bid_end_time || 0).getTime() ? (
                        <React.Fragment>
                          {type != "Open For Bids" &&
                            user_name !==
                            this.props.currentUser.user_name && (
                              <label>This auction has been ended!</label>
                            )}
                          {user_name === this.props.currentUser.user_name &&
                            this.state.message === null ? (
                            <button
                              onClick={() =>
                                this.confirmMnemonics(false, false, true)
                              }
                              disabled={this.state.isLoading}
                              className="btn BtnBlack py-2 px-4 mb-2 mb-sm-0 w-100"
                              style={{ fontSize: "13px !important" }}
                            >
                              Finalize Auction{" "}
                              {this.state.isLoading && (
                                <i className="fas fa-asterisk fa-spin" />
                              )}{" "}
                            </button>
                          ) : (
                            (type === "Open For Bids" ||
                              new Date().getTime() <
                              new Date(bid_end_time || 0).getTime()) && (
                              <button
                                onClick={this.openPlaceBidder}
                                className="btn BtnBlack py-2 px-4 mb-2 mb-sm-0 w-100"
                                disabled={isPurchasing}
                              >
                                Place a bid{" "}
                                {this.state.isOpeningPlaceBidModal && (
                                  <i className="fas fa-asterisk fa-spin" />
                                )}
                              </button>
                            )
                          )}
                        </React.Fragment>
                      ) : (
                        !this.state.isLoading &&
                        (user_name !== this.props.currentUser.user_name ? (
                          <button
                            onClick={this.openPlaceBidder}
                            className="btn BtnBlack py-2 px-2 px-sm-4 mb-2 mb-sm-0 w-100"
                            disabled={isPurchasing || on_sale === 0}
                          >
                            {on_sale === 0 ? "Not for sale" : "Place a bid"}{" "}
                            {this.state.isOpeningPlaceBidModal && (
                              <i className="fas fa-asterisk fa-spin" />
                            )}
                          </button>
                        ) : (
                          user_name === this.props.currentUser.user_name &&
                          on_sale !== 0 && (
                            <label
                              style={{ fontSize: "15px", marginTop: "8px" }}
                              className="form-label CeraBold d-block"
                            >
                              You owned this NFT
                            </label>
                          )
                        ))
                      )} */}
                      {/* {user_name === this.props.currentUser.user_name && !is_equity &&
                        (nft_minted_hash === null ||
                          order === null ||
                          (order && order.order_hash === null)) &&
                        moment(timestamp).diff(Date.now(), "hours") * -1 <=
                        1 && (
                          <React.Fragment>
                            <label className="form-label CeraBold d-block">{`"${title}" is minting in background it will take around few minutes to complete. Please wait...`}</label>
                          </React.Fragment>
                        )}
                      {user_name === this.props.currentUser.user_name && !is_equity &&
                        (nft_minted_hash === null ||
                          order === null ||
                          (order && order.order_hash === null)) &&
                        moment(timestamp).diff(Date.now(), "hours") * -1 >
                        1 && !is_equity && (
                          <React.Fragment>
                            <label className="form-label CeraBold d-block">
                              {`"${title}" is taking too long, You can retry the minting process by `}
                              <span
                                style={{ cursor: "pointer", color: "blue" }}
                                className="BlueColor"
                                onClick={() => this.confirmMnemonics(true)}
                              >
                                Clicking Here
                              </span>
                            </label>
                          </React.Fragment>
                        )} */}

                    </div>
                    <div
                      className={`col-6 text-center mt-2 ${nftDetailObject?.is_burned !== 0 && nftDetailObject?.is_burned !== undefined
                        ? ""
                        : "d-none"
                        }`}
                    >
                      <label className="form-label CeraBold d-block">
                        BURNED
                      </label>
                    </div>
                    <div className="col-6 text-center">
                      {/* {nftDetailObject?.type === "Timed Auction" &&
                        new Date(bid_end_time).getTime() >
                        new Date().getTime() ? (
                        <React.Fragment>
                          <label
                            style={{ fontSize: "15px" }}
                            className="text-secondary w-100 text-center"
                          >
                            Auction will end in
                          </label>
                          <label
                            style={{ fontSize: "16px" }}
                            className="text-secondary w-100 text-center"
                          >
                            <strong>
                              <Countdown date={new Date(bid_end_time)} />
                            </strong>
                          </label>
                        </React.Fragment>
                      ) : (
                        <label
                          style={{ fontSize: "15px", marginTop: "8px" }}
                          className="form-label CeraBold d-block"
                        >
                          Sell Type:{" "}
                          <span className="GreyColor">
                            {type != null ? (
                              type
                            ) : (
                              <SkeletonLoading style={{ width: "10%" }} />
                            )}
                          </span>
                        </label>
                      )} */}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <ConfirmLogin
        title={`Want to purchase "${nftDetailObject?.title}" ?`}
        message={
          <p>
            Please <Link id="link-target" to="/login" />{" "}
            <span
              style={{ cursor: "pointer", color: "#2929ff" }}
              onClick={() => {
                document.getElementById("loginConfirmationBtn").click();
                document.getElementById("link-target").click();
              }}
              className="BlueColor"
            >
              Login
            </span>{" "}
            to continue complete purchasing.
          </p>
        }
      />

      <InsufficientBalance
        // title={`Insufficient Balance ${this.props.balance.NST} NST`}
        message={
          <p>
            Please <Link id="link-target1" to="/swap" />{" "}
            <span
              style={{ cursor: "pointer", color: "#2929ff" }}
              onClick={() => {
                document.getElementById("insufficientBalanceBtn").click();
                document.getElementById("link-target1").click();
              }}
              className="BlueColor"
            >
              Swap
            </span>{" "}
            with NuCoin (NUC) to continue complete purchasing.
          </p>
        }
      />
     {/* <PlaceBid />  */}
      {/* {this.confirmationModal()} */}
      {/* <PlaceBid token={this.state.data} auctionStatus={this.state.auctionStatus} />
      <MessageBox title={isError ? "Information" : "Transaction"} message={message} isError={isError} callback={() => this.componentDidMount()} isProcessing={isPurchasing} />
      <BurnNFT tokenId={id} title={title} />
      <KycStatus />
      <GeneratePromoCode token_id={id} user_id={user_id} callback={this.componentDidMount.bind(this)} />
      <TurnOnSale tokenId={id} callback={this.componentDidMount.bind(this)} />
      <RedeemNFT token_id={id} user_id={user_id} callback={this.componentDidMount.bind(this)} />
      <PaymentMethodSelection />
      <PayPalPaymentModal id={id} title={title} price={price} user_id={this.props.currentUser.user_id} user_name={this.props.currentUser.user_name} query={fiatPaymentQuery} />
      <MissingMnemonics
        callback={() => {
          this.confirmMnemonics(this.state.isForAnalysing, this.state.isForOpenSale, this.state.isForAuctionFinalize, this.state.cancelOrder);
        }}
      /> */}
      {/* {id && user_name === this.props.currentUser?.user_name && (
        <EditNFT data={this.state.data}
          callback={(title, description) => {
            this.setState({
              ...this.state,
              data: { ...this.state.data, title, description },
            });
          }}
        />
      )}
      <FiatPaymentResponse query={parseQueryParamsToObject(this.props.location.search)}
      /> */}
      {/* <TransferNFT
        callback={this.componentDidMount.bind(this)}
        token_id={id}
        isEquity={is_equity}
        availableCopies={available_copies}
      /> */}
      {/* <TopUpBalance />
      <NftLikerListModal
        show={this.state.showLikerListModal === true}
        nftID={this.state.data.id ?? null}
        totalReactions={this.state.total_count ?? 0}
        userToken={this.props.token}
        reactions={this.state.reactions}
        onCancelPress={() => {
          this.setState((state) => ({ ...state, showLikerListModal: false }));
        }}

      /> */}
    </main>
  );
};

export default ItemDetail;