// src/components/NFTDetail/NFTDetailDesign.jsx
import React, { useEffect, useState } from "react";
import "./NFTDetailDesign.css";
import { addComment, getComment } from "../../api/nft/nft";
import { errorMessageHandler } from "../../utils/utils";
import { Link, useParams } from "react-router-dom";
import ErrorMessage from "../Layouts/ErrorMessage/ErrorMessage";
import AddAndFetchComment from "./Comment/AddAndFetchComment";

const ItemDetail = () => {
  const { id } = useParams();

  //Add comment
  const [comment, setComment] = useState("")
  const [commentLoader, setCommentLoader] = useState(false)
  const [commentError, setCommentError] = useState("")
  //Fetch comment
  const [commentList, setCommentList] = useState([])
  const [commentListPagination, setCommentListPagination] = useState({})
  const [fetchCommentLoader, setFetchCommentLoader] = useState(false)
  const [fetchCommentError, setFetchCommentError] = useState("")
  const [fetchCommentPage, setFetchCommentPage] = useState(1)























  // Placeholder UI-only sample data
 const attributes = [
    { trait_type: "Background", value: "Purple" },
    { trait_type: "Eyes", value: "Laser" },
    { trait_type: "Mouth", value: "Smile" },
    { trait_type: "Hat", value: "Cap" },
    { trait_type: "Rarity", value: "Epic" },
  ];

  const owners = [
    { user_name: "alice", display_name: "Alice", role: "Current Owner", date: "2025-08-12" },
    { user_name: "bob", display_name: "Bob", role: "Previous Owner", date: "2025-06-04" },
    { user_name: "charlie", display_name: "Charlie", role: "Minter", date: "2025-03-21" },
  ];

  const comments = [
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
    { user: "neo", text: "Amazing piece!", time: "2h ago" },
    { user: "trinity", text: "Love the colors and vibe.", time: "1d ago" },
  ];

  const activity = [
    { label: "Listed", detail: "Fixed Price 12.5 NST", time: "2h ago" },
    { label: "Transferred", detail: "From Bob to Alice", time: "6d ago" },
    { label: "Minted", detail: "By Charlie", time: "3mo ago" },
  ];

  //Add comment
  const commentHandler = async () => {
    try {
      setCommentLoader(true);
      setCommentError("");
      const { data } = await addComment(id, { review_text: comment });
      setCommentList(prev => {
        const alreadyExists = prev.some(c => c._id === data.data._id);
        return alreadyExists ? prev : [data.data, ...prev];
      });
      setComment("");
      setCommentLoader(false);
    } catch (e) {
      setCommentLoader(false);
      setCommentError(errorMessageHandler(e));
    }
  };

  //Fetch comment
  useEffect(() => {
    if (fetchCommentPage > 1) fetchComment();
  }, [fetchCommentPage]);

  const loadMoreListed = () => {
    if (commentListPagination?.has_next_page) setFetchCommentPage(prev => prev + 1);
  };




  const fetchComment = async () => {
    try {
      setFetchCommentLoader(true);
      const { data } = await getComment(id, fetchCommentPage);
      const incoming = data?.data?.comments || [];
      const pagination = data?.data?.pagination || {};

      setCommentList(prev => (fetchCommentPage === 1 ? incoming : [...prev, ...incoming]));
      setCommentListPagination({
        ...pagination,
        current_page: Number(pagination.current_page)
      });
      setFetchCommentLoader(false);
    } catch (e) {
      setFetchCommentLoader(false);
      setFetchCommentError(errorMessageHandler(e));
    }
  };

  useEffect(() => {
    fetchComment()
  }, [])

  return (
    <main>
      <section id="NFTDetailDesign" className="pt-4 pt-lg-5">
        <div className="container-fluid">
          <div className="row justify-content-center gx-4 gy-4">
            {/* Media column */}
            <div className="col-12 col-lg-6 col-xxl-7 d-flex">
              <div className="NFTDetailDesign__media w-100">
                {/* Image placeholder; swap with <video> if needed */}
                <div className="NFTDetailDesign__mediaFrame rounded">
                  <img
                    className="img-fluid rounded w-100 h-100 object-fit-cover"
                    src="/images/img-nft-detail.png"
                    alt="NFT"
                  />
                </div>
                {/* Mobile title + price */}
                <div className="d-lg-none mt-3">
                  <h2 className="HeadingEllipsis mb-2">Neon Skyline #1287</h2>
                  <div className="d-flex align-items-center justify-content-between">
                    <p className="mb-0">
                      <span className="text-secondary">Price</span>{" "}
                      <span className="color-red fw-bold">12.50 NST</span>
                    </p>
                    <span className="badge bg-dark-subtle text-dark">Fixed Price</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Info column */}
            <div className="col-12 col-lg-6 col-xxl-5">
              <div className="NFTDetailDesign__panel d-flex flex-column h-100">
                {/* Title + actions */}
                <div className="d-none d-lg-flex align-items-start justify-content-between mb-2">
                  <h2 className="HeadingEllipsis me-3 mb-0">Neon Skyline #1287</h2>
                  <button className="btn btn-outline-secondary btn-sm px-3">
                    •••
                  </button>
                </div>

                {/* Price + quick facts */}
                <div className="NFTDetailDesign__priceCard rounded p-3 mb-3">
                  <div className="row align-items-center">
                    <div className="col-sm-6 mb-2 mb-sm-0">
                      <div className="text-secondary">Price</div>
                      <div className="fs-4 fw-bold color-red">12.50 NST</div>
                    </div>
                    <div className="col-sm-6">
                      <div className="d-flex gap-3 small text-secondary justify-content-sm-end">
                        <div className="text-nowrap">
                          <span className="text-dark fw-semibold">Token ID:</span> 987654
                        </div>
                        <div className="text-nowrap">
                          <span className="text-dark fw-semibold">Supply:</span> 1 of 1
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Owner + Creator */}
                <div className="row g-3 mb-3">
                  <div className="col-6">
                    <label className="form-label CeraBold d-block mb-1">Creator</label>
                    <div className="d-flex align-items-center">
                      <div className="rounded-circle NFTDetailDesign__avatar me-2"></div>
                      <div className="text-truncate">StudioX</div>
                    </div>
                  </div>
                  <div className="col-6">
                    <label className="form-label CeraBold d-block mb-1">Owner</label>
                    <div className="d-flex align-items-center">
                      <div className="rounded-circle NFTDetailDesign__avatar me-2"></div>
                      <div className="text-truncate">Alice</div>
                    </div>
                  </div>
                </div>

                {/* Actions */}
                <div className="row g-2 mb-4">
                  <div className="col-12 col-sm-6">
                    <button className="btn BtnBlack w-100 py-2">Buy Now</button>
                  </div>
                  <div className="col-12 col-sm-6">
                    <button
                      className="btn btn-outline-dark w-100 py-2"
                      data-bs-toggle="modal"
                      data-bs-target="#transferModalDesign"
                    >
                      Transfer NFT
                    </button>
                  </div>
                </div>

                {/* Tabs */}
                <ul className="nav nav-tabs BorderBottom mb-3" role="tablist">
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link active"
                      id="comments-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#comments"
                      type="button"
                      role="tab"
                      aria-controls="comments"
                      aria-selected="true"
                    >
                      Comments
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="owners-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#owners"
                      type="button"
                      role="tab"
                      aria-controls="owners"
                      aria-selected="false"
                    >
                      Owners History
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="activity-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#activity"
                      type="button"
                      role="tab"
                      aria-controls="activity"
                      aria-selected="false"
                    >
                      Activity
                    </button>
                  </li>
                  <li className="nav-item" role="presentation">
                    <button
                      className="nav-link"
                      id="details-tab"
                      data-bs-toggle="tab"
                      data-bs-target="#details"
                      type="button"
                      role="tab"
                      aria-controls="details"
                      aria-selected="false"
                    >
                      Details
                    </button>
                  </li>
                </ul>
              

                <div className="tab-content">
                  {/* Comments */}
                  <div
                    className="tab-pane fade show active"
                    id="comments"
                    role="tabpanel"
                    aria-labelledby="comments-tab"
                  >
                    <div className="NFTDetailDesign__commentInput rounded p-3 mb-3">
                      <div className="d-flex align-items-center gap-2">
                        <div className="rounded-circle NFTDetailDesign__avatar me-2"></div>
                        <input
                          className="form-control flex-grow-1"
                          placeholder="Write a comment..."
                          value={comment}
                          onChange={(e) => {
                            setComment(e.target.value)

                          }}

                        // readOnly
                        />

                        <button disabled={commentLoader} style={{ opacity: commentLoader ? 0.5 : 1 }} onClick={commentHandler} className="btn BtnBlack px-3">Post
                          {
                            commentLoader && <i className="fas fa-asterisk fa-spin text-center" />
                          }


                        </button>

                      </div>
                      {commentError && <ErrorMessage message={commentError} />}
                      <div className="NFTDetailDesign__reactions d-flex align-items-center gap-2 mt-2">
                        <button className="btn btn-light btn-sm" disabled>👍</button>
                        <button className="btn btn-light btn-sm" disabled>❤️</button>
                        <button className="btn btn-light btn-sm" disabled>🔥</button>
                        <button className="btn btn-light btn-sm" disabled>🎉</button>
                        <span className="small text-secondary ms-auto">24 reactions</span>
                      </div>
                    </div>



                    <div className="NFTDetailDesign__commentsList">
                      {fetchCommentError && !fetchCommentLoader ? (
                        <p>Unable to load comments</p>
                      ) : fetchCommentLoader && commentList.length === 0 ? (
                        <div className="d-flex justify-content-center flex-wrap">
                          loading...
                        </div>
                      ) : !fetchCommentLoader && commentList.length === 0 ? (
                        <p>No comment exist</p>
                      ) : (
                        <>
                          {commentList.map((c, idx) => (
                            <div key={idx} className="d-flex align-items-start mb-3">
                              <div className="rounded-circle NFTDetailDesign__avatar me-2"></div>
                              <div className="w-100">
                                <div className="d-flex align-items-center justify-content-between">
                                  <div>
                                    <div className="fw-semibold">{c.user_meta.name}</div>
                                    <div className="text-secondary small">{c.createdAt}</div>
                                  </div>
                                </div>
                                {/* <div className="mt-1">{c.review_text}</div> */}
                                <p>{c.review_text}</p>
                                {/* <div className="d-flex align-items-center gap-2 mt-2">
                                  <button className="btn btn-outline-light btn-xs" disabled>❤️ 3</button>
                                  <button className="btn btn-outline-light btn-xs" disabled>👍 1</button>
                                  <button className="btn btn-light btn-xs" disabled>React</button>
                                </div> */}
                              </div>
                            </div>
                          ))}

                          <div className="w-100">
                            <center>
                              {commentListPagination?.has_next_page && (
                                <>
                                  {fetchCommentLoader ? (
                                    <i className="fas fa-asterisk fa-spin" />
                                  ) : (
                                    <p onClick={loadMoreListed}>Load More</p>
                                  )}
                                </>
                              )}
                            </center>
                          </div>
                        </>
                      )}
                    </div>



                  </div>

                  {/* Owners History */}
                  <div
                    className="tab-pane fade"
                    id="owners"
                    role="tabpanel"
                    aria-labelledby="owners-tab"
                  >
                    <div className="NFTDetailDesign__owners">
                      {owners.map((o, i) => (
                        <div key={i} className="d-flex align-items-center mb-3">
                          <div className="rounded-circle NFTDetailDesign__avatar me-2"></div>
                          <div className="flex-grow-1">
                            <div className="d-flex align-items-center justify-content-between">
                              <div className="text-truncate">
                                <span className="fw-semibold">{o.display_name || o.user_name}</span>
                                <span className="text-secondary"> — {o.role}</span>
                              </div>
                              <span className="small text-secondary">{o.date}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Activity */}
                  <div
                    className="tab-pane fade"
                    id="activity"
                    role="tabpanel"
                    aria-labelledby="activity-tab"
                  >
                    <div className="NFTDetailDesign__activity">
                      {activity.map((a, i) => (
                        <div key={i} className="d-flex align-items-start mb-3">
                          <div className="NFTDetailDesign__dot mt-2 me-2"></div>
                          <div className="flex-grow-1">
                            <div className="fw-semibold">{a.label}</div>
                            <div className="small text-secondary">{a.detail}</div>
                            <div className="small text-secondary">{a.time}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Details */}
                  <div
                    className="tab-pane fade"
                    id="details"
                    role="tabpanel"
                    aria-labelledby="details-tab"
                  >
                    <div className="mb-3">
                      <label className="form-label CeraBold d-block">Description</label>
                      <p className="mb-0">
                        A vibrant neon render of a futuristic city skyline. Part of the
                        Cyber Skies collection.
                      </p>
                    </div>

                    <div className="mb-3">
                      <label className="form-label CeraBold d-block">Attributes</label>
                      <div className="NFTDetailDesign__attributes">
                        {attributes.map((a, i) => (
                          <div key={i} className="NFTDetailDesign__attr rounded p-2">
                            <div className="small text-secondary">{a.trait_type}</div>
                            <div className="fw-semibold">{a.value}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="row g-3">
                      <div className="col-6 col-md-4">
                        <div className="small text-secondary">Blockchain</div>
                        <div className="fw-semibold">Substrate</div>
                      </div>
                      <div className="col-6 col-md-4">
                        <div className="small text-secondary">Contract</div>
                        <div className="fw-semibold text-truncate">0x1234...89ab</div>
                      </div>
                      <div className="col-6 col-md-4">
                        <div className="small text-secondary">Creator Royalties</div>
                        <div className="fw-semibold">5%</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Bottom helper line for spacing on large screens */}
                <div className="mt-auto d-none d-lg-block"></div>
              </div>
            </div>
          </div>
        </div>

        {/* Transfer modal (UI-only) */}
        <div
          className="modal fade"
          id="transferModalDesign"
          tabIndex="-1"
          aria-labelledby="transferModalDesignLabel"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content NFTDetailDesign__modal">
              <div className="modal-header">
                <h5 className="modal-title" id="transferModalDesignLabel">
                  Transfer NFT
                </h5>
                <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
              </div>
              <div className="modal-body">
                <div className="mb-3">
                  <label className="form-label">Recipient Username or Address</label>
                  <input className="form-control" placeholder="Enter recipient..." disabled readOnly />
                </div>
                <div className="mb-3">
                  <label className="form-label">Note (optional)</label>
                  <textarea className="form-control" rows="3" placeholder="Message..." disabled readOnly />
                </div>
                <small className="text-secondary">
                  UI only — form is not functional in this design.
                </small>
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" data-bs-dismiss="modal">
                  Cancel
                </button>
                <button className="btn BtnBlack" disabled>
                  Transfer
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default ItemDetail;