import React, { useState, useRef, useEffect, useCallback } from 'react';
import { getListedNftList, getMintedNftList, getOwnOnSaleItem, getOwnProfile, uploadProfileCover } from '../../api/profile/profile';
import NotLoggedInRedirection from '../Auth/NotLoggedInRedirection/NotLoggedInRedirection';
import { Link } from 'react-router-dom';
import NFTItem from '../Layouts/NFTItem/NFTItem';
import { mintNFT } from '../../api/nft/nft';
import ErrorMessage from '../Layouts/ErrorMessage/ErrorMessage';
import "./MyItem.css"
export default function MyItems() {

    const [activeTab, setActiveTab] = useState("onSale");
    //loading state
    const [profileLoading, setProfileLoading] = useState(true)
    const [listingLoading, setListingLoading] = useState(true)
    const [mintingLoading, setMintingLoading] = useState(false)
    const [isLoadingMore, setIsLoadingMore] = useState(false);
    const [error, setError] = useState(null);
    //data state
    const [profile, setUserProfile] = useState({})
    const [listedNftList, setListedNftList] = useState([])
    const [mintedNftList, setMintedNftList] = useState([])
    //data pagination
    const [mintingPagination, setMintingPagination] = useState({})
    const [listingPagination, setListingPagination] = useState({})
    //default page
    const [listPage, setListPage] = useState(1)
    const [mintPage, setMintPage] = useState(1)

    //cover image
    const [coverImgSrc, setCoverImgSrc] = useState(null)
    const [isUploadingCover, setIsUploadingCover] = useState(false);

    const fetchInitialData = async () => {
        try {
            setProfileLoading(true);

            await Promise.all([
                getOwnProfile()
                    .then(res => setUserProfile(res.data.data))
                    .catch(() => { }), // ignore error

                getListedNftList(1)
                    .then(res => {
                        setListedNftList(res.data.data.tokens);
                        setListingPagination(res.data.data.pagination);
                    })
                    .catch(() => { setError("Getting some issue to load listed item") }),

                getMintedNftList(1)
                    .then(res => {
                       
                        setMintedNftList(res.data.data.tokens);
                        setMintingPagination(res.data.data.pagination);
                    })
                    .catch(() => { })
            ]);
        } finally {
            setProfileLoading(false);
            setListingLoading(false);
            setMintingLoading(false);
        }
    };

    useEffect(() => {
        fetchInitialData();
    }, []);

    const fetchMoreListedNftList = async page => {

        if (!listingPagination?.has_next_page) return;
        try {
            setIsLoadingMore(true);
            const res = await getListedNftList(page);
            setListedNftList(prev => [...prev, ...res.data.data.tokens]);
            setListingPagination(res.data.data.pagination);
        } finally {
            setIsLoadingMore(false);
        }
    };

    const fetchMoreMintedNftList = async page => {
        if (!mintingPagination?.has_next_page) return;
        try {
            setIsLoadingMore(true);
            const res = await getMintedNftList(page);
            setMintedNftList(prev => [...prev, ...res.data.data.tokens]);
            setMintingPagination(res.data.data.pagination);
        } finally {
            setIsLoadingMore(false);
        }
    };

    useEffect(() => {
        if (listPage > 1) fetchMoreListedNftList(listPage);
    }, [listPage]);

    useEffect(() => {
        if (mintPage > 1) fetchMoreMintedNftList(mintPage);
    }, [mintPage]);

    const loadMoreListed = () => {
        if (listingPagination?.has_next_page) setListPage(prev => prev + 1);
    };

    const loadMoreMinted = () => {
        if (mintingPagination?.has_next_page) setMintPage(prev => prev + 1);
    };




    let uploadProfileCoverPhoto = async (e) => {
        try {
            const input = e.target;
            const file = input.files && input.files[0];
            if (!file) return;

            // Runtime type and size checks
            const allowed = ["image/png", "image/jpeg", "image/gif"];
            if (!allowed.includes(file.type)) {
                // show toast/message as per your app's pattern
                console.warn("Unsupported file type");
                input.value = "";
                return;
            }
            const sizeMB = file.size / (1024 * 1024);
            if (sizeMB > 10) { // tighten limit as needed
                alert("Upload failed. Your file exceeds the 10MB limit.")
                input.value = "";
                return;
            }

            // Fast preview
            const objectUrl = URL.createObjectURL(file);
            setCoverImgSrc(objectUrl);

            setIsUploadingCover(true);
            const formData = new FormData();
            formData.append("img", file);

            const res = await uploadProfileCover(formData);
            // Revoke object URL after upload to avoid leaks
            URL.revokeObjectURL(objectUrl);
        } catch (err) {
            console.error("Profile upload error", err);
            alert("Unable to upload profile cover photo. Try again in a moment.")
            // show toast/Error UI instead of alert
        } finally {
            setIsUploadingCover(false);
            // allow re-selecting the same file
            if (e?.target) e.target.value = "";
        }
    };

    return (

        <main>
            <section id="ItemsProfile" className="py-5 BgGrey">
                <div className="container">
                    <div className='row' id='zIndexMob'>
                        <div className="text-center">
                            <div className="position-relative CoverImageBox">
                                <input id="input-file" onChange={uploadProfileCoverPhoto} type="file" accept="image/png, image/gif, image/jpeg" style={{ display: 'none' }} />
                                {profileLoading ? (
                                    <div className="w-100 rounded d-block CoverSkeleton" aria-busy="true" />
                                ) : (


                                    <img
                                        style={{ height: '300px' }}
                                        src={coverImgSrc ? coverImgSrc : profile?.cover_image ? `${process.env.REACT_APP_IMAGE_URL}/profile/covers/${profile?.cover_image}` : "/images/cover.jpeg"}
                                        alt="Cover Image"
                                        className="w-100 rounded d-block CoverImage"
                                    />
                                )}
                                {!profileLoading && (
                                    <button
                                        onClick={() => { document.getElementById('input-file').click(); }}
                                        className="rounded-pill btn BtnBlue px-3 position-absolute CoverActionBtn"
                                        disabled={isUploadingCover}
                                    >
                                        {isUploadingCover ? <i className="fas fa-asterisk fa-spin" /> : "Add Cover"}
                                    </button>

                                )}
                            </div>
                            {profile?.user_name && profile?.profile_image && <img style={{ backgroundColor: 'white', width: '120px !important', height: '120px !important' }} src={`${process.env.REACT_APP_IMAGE_URL}/profile/personalImage/${profile?.profile_image}`} alt="Profile Image" className="rounded-circle d-block mx-auto w-100 h-100 position-relative ProfileImg mb-3" />}
                            {profile?.user_name && !profile?.profile_image && <img style={{ backgroundColor: 'white', width: '120px !important', height: '120px !important' }} src="/images/user.png" alt="Profile Image" className="rounded-circle d-block mx-auto w-100 h-100 position-relative ProfileImg mb-3" />}

                            <button style={{ width: '35%' }} className="rounded-pill TextEllipsis BgGrey px-3 GreyColor mb-3">
                                {profile?.public_address || profile?.user_name}
                            </button>
                            {profile?.display_name && <p className="m-0"><strong>{profile?.display_name}</strong></p>}
                            {profile?.twitter_username && <p><i className="fa fa-twitter me-2" /> {profile?.twitter_username} {profile?.site_or_portfolio != null ? <React.Fragment> <i className="fa fa-globe me-2" /> {profile?.site_or_portfolio}</React.Fragment> : ''} </p>}



                        </div>
                        <div className="d-flex justify-content-center align-items-center mb-3">
                            <Link style={{ paddingTop: '9px' }} to="/user/profile/edit" className="rounded-pill btn BtnBorder px-3 shadow-none me-2 RoundButtonHeight">Edit Profile</Link>
                        </div>


                        <div className="TabBox">
                            <ul className="nav nav-tabs justify-content-center BorderBottom mb-4" id="myTab" role="tablist" style={{ marginTop: "100px" }}>
                                <li className="nav-item" role="presentation">
                                    <button

                                        className="nav-link active" id="Sale-tab" data-bs-toggle="tab" data-bs-target="#Sale" type="button" role="tab" aria-controls="Sale" aria-selected="true">On Sale</button>
                                </li>
                                <li className="nav-item" role="presentation">
                                    <button
                                        className="nav-link" id="Owned-tab" data-bs-toggle="tab" data-bs-target="#Owned" type="button" role="tab" aria-controls="Owned" aria-selected="false">Owned</button>
                                </li>


                            </ul>
                            <div className="tab-content MarketDataCard" id="myTabContent">

                                <div className="tab-pane fade show active" id="Sale" role="tabpanel" aria-labelledby="Sale-tab">

                                    {error && !listingLoading ? (
                                        <ErrorMessage title="Unable to load items" message={error} />
                                    ) : listingLoading && listedNftList.length === 0 ? (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {new Array(8).fill(1).map((_, index) => (
                                                <NFTItem key={index} />
                                            ))}
                                        </div>
                                    ) : !listingLoading && listedNftList.length === 0 ? (
                                        <Link to="/">
                                            <div className="text-md-center py-5">
                                                <h2>No Sales items found</h2>
                                                <p className="GreyColor">
                                                    Come back soon! Or try to browse<br />
                                                    something for you on our marketplace
                                                </p>
                                                <button className="btn BtnBlack py-2 px-3">Browse Marketplace</button>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {listedNftList.map((data) => (
                                                <NFTItem key={data.payload} item={data} />
                                            ))}

                                            <div className="w-100">
                                                <center>
                                                    {listingPagination.has_next_page && (
                                                        <button
                                                            onClick={loadMoreListed}
                                                            disabled={isLoadingMore || listingLoading}
                                                            style={{ width: "30%" }}
                                                            className="btn BtnBlack"
                                                        >
                                                            Load More{" "}
                                                            {isLoadingMore && <i className="fas fa-asterisk fa-spin" />}
                                                        </button>
                                                    )}
                                                </center>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="tab-pane fade" id="Owned" role="tabpanel" aria-labelledby="Owned-tab">
                                    {error && !mintingLoading ? (
                                        <ErrorMessage title="Unable to load your minted items" message={error} />
                                    ) : mintingLoading && mintedNftList.length === 0 ? (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {new Array(8).fill(1).map((_, index) => (
                                                <NFTItem key={index} />
                                            ))}
                                        </div>
                                    ) : !mintingLoading && mintedNftList.length === 0 ? (
                                        <Link to="/">
                                            <div className="text-md-center py-5">
                                                <h2>No mint items found</h2>
                                                <p className="GreyColor">
                                                    Come back soon! Or try to browse<br />
                                                    something for you on our marketplace
                                                </p>
                                                <button className="btn BtnBlack py-2 px-3">Browse Marketplace</button>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {mintedNftList.map((data) => (
                                                <NFTItem key={data.payload} item={data} />
                                            ))}

                                            <div className="w-100">
                                                <center>
                                                    {mintingPagination.has_next_page && (
                                                        <button
                                                            onClick={loadMoreMinted}
                                                            disabled={isLoadingMore || mintingLoading}
                                                            style={{ width: "30%" }}
                                                            className="btn BtnBlack"
                                                        >
                                                            Load More{" "}
                                                            {isLoadingMore && <i className="fas fa-asterisk fa-spin" />}
                                                        </button>
                                                    )}
                                                </center>
                                            </div>
                                        </div>
                                    )}
                                </div>

                                {/* <div className="tab-pane fade" id="Created" role="tabpanel" aria-labelledby="Created-tab">
                                {
                                    !itemsCreated.isLoading && itemsCreated.list.length === 0 ? (
                                        <Link to="/">
                                            <div className="text-md-center py-5">
                                                <h2>No Created items found</h2>
                                                <p className="GreyColor">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                                <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {
                                                itemsCreated.list.map(data => <NFTItem key={data.payload} item={data} />)
                                            }
                                            {
                                                itemsCreated.isLoading && new Array(10).fill(1).map((_, index) => <NFTItem key={index} />)
                                            }
                                            <div className="w-100">
                                                <center>
                                                    {itemsCreated.loadMore && <button onClick={() => this.fetchItems(2, itemsCreated.page + 1)} disabled={itemsCreated.isLoading} style={{ width: '30%' }} className="btn BtnBlack">Load More {itemsCreated.isLoading && <i className="fas fa-asterisk fa-spin" />}</button>}
                                                </center>
                                            </div>
                                        </div>
                                    )
                                }
                            </div> */}
                                {/* <div className="tab-pane fade" id="PendingNFT" role="tabpanel" aria-labelledby="Pending-tab">
                                {
                                    !itemsPending.isLoading && itemsPending.list.length === 0 ? (
                                        <Link to="/">
                                            <div className="text-md-center py-5">
                                                <h3>No Pending items found</h3>
                                                <p className="GreyColor Fsize_16">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                                <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {
                                                itemsPending.list.map(data => <NFTItem key={data.payload} item={data} />)
                                            }
                                            {
                                                itemsPending.isLoading && new Array(10).fill(1).map((_, index) => <NFTItem key={index} />)
                                            }
                                            <div className="w-100">
                                                <center>
                                                    {itemsPending.loadMore && <button onClick={() => this.fetchItems(3, itemsPending.page + 1)} disabled={itemsPending.isLoading} style={{ width: '30%' }} className="btn BtnBlack">Load More {itemsPending.isLoading && <i className="fas fa-asterisk fa-spin" />}</button>}
                                                </center>
                                            </div>
                                        </div>
                                    )
                                }
                            </div> */}
                                {/* <div className="tab-pane fade" id="Activity" role="tabpanel" aria-labelledby="Activity-tab">
                                <div className="py-5">
                                    <table className="table mb-3">
                                        <thead>
                                            <tr>
                                                <th scope="col">Token ID</th>
                                                <th scope="col">Name</th>
                                                <th scope="col">Price / Bid Amount</th>
                                                <th scope="col">Order ID</th>
                                                <th scope="col">Minted Hash</th>
                                                <th scope="col">Timestamp</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {
                                                activities.list.map(data => (
                                                    <tr>
                                                        <th scope="row">{data.token_id}</th>
                                                        <td className="shadows">
                                                            <img className="pictures" src="https://api.vulcanstats.io/data/Vulcan/imgMaps/NFT26820.png" />
                                                            <a className="wolf px-2">{data.title}</a>
                                                        </td>
                                                        <td>{!data.bid_amount ? data.price ? data.price : '-' : '-'} / {data.bid_amount || '-'}</td>
                                                        <td>{data.order_id}</td>
                                                        <td>{data.nft_minted_hash}</td>
                                                        <td>
                                                            <span>01:08 28-Feb-2022</span>
                                                        </td>
                                                    </tr>
                                                ))
                                            }


                                        </tbody>
                                    </table>
                                    <nav aria-label="Page navigation example">
                                        <ul className="pagination justify-content-end">
                                            <li className="page-item"><a className="page-link" href="#">Previous</a>
                                            </li>
                                            <li className="page-item"><a className="page-link" href="#">1</a></li>
                                            <li className="page-item"><a className="page-link" href="#">2</a></li>
                                            <li className="page-item"><a className="page-link" href="#">3</a></li>
                                            <li className="page-item"><a className="page-link" href="#">Next</a></li>
                                        </ul>
                                    </nav>
                                </div>
                            </div> */}
                                {/* <div className="tab-pane fade" id="Equity" role="tabpanel" aria-labelledby="Pending-tab">
                                {
                                    !itemsEquity.isLoading && itemsEquity.list.length === 0 ? (
                                        <Link to="/">
                                            <div className="text-md-center py-5">
                                                <h2>No Equity items found</h2>
                                                <p className="GreyColor Fsize_16">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                                <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                            </div>
                                        </Link>
                                    ) : (
                                        <div className="d-flex justify-content-center flex-wrap">
                                            {
                                                itemsEquity.list.map(data => <NFTItem key={data.payload} item={data} />)
                                            }
                                            {
                                                itemsEquity.isLoading && new Array(10).fill(1).map((_, index) => <NFTItem key={index} />)
                                            }
                                            <div className="w-100">
                                                <center>
                                                    {itemsEquity.loadMore && <button onClick={() => this.fetchItems(3, itemsEquity.page + 1)} disabled={itemsEquity.isLoading} style={{ width: '30%' }} className="btn BtnBlack">Load More {itemsEquity.isLoading && <i className="fas fa-asterisk fa-spin" />}</button>}
                                                </center>
                                            </div>
                                        </div>
                                    )
                                }
                            </div> */}
                                {/* <div className="tab-pane fade" id="Following" role="tabpanel" aria-labelledby="Following-tab">
                                <div className="text-md-center py-5">
                                    <h2>No Following items found</h2>
                                    <p className="GreyColor">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                    <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="Follower" role="tabpanel" aria-labelledby="Follower-tab">
                                <div className="text-md-center py-5">
                                    <h2>No Follower items found</h2>
                                    <p className="GreyColor">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                    <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                </div>
                            </div>
                            <div className="tab-pane fade" id="Hidden" role="tabpanel" aria-labelledby="Hidden-tab">
                                <div className="text-md-center py-5">
                                    <h2>No Hidden items found</h2>
                                    <p className="GreyColor">Come back soon! Or try to browse <br /> something for you on our marketplace</p>
                                    <a href="#" className="btn BtnBlack py-2 px-3">Browse Marketplace</a>
                                </div>
                            </div> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <NotLoggedInRedirection />
        </main>
    );
}
