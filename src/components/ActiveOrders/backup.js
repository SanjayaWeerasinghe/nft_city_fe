import React, { useState, useEffect } from "react";
import "./ActiveOrders.css";
import axios from "axios";
import { getActiveOrders } from "../../api/nft/nft";
import { render } from "@testing-library/react";

const API_URL = "/nft-service/active-orders";

const ActiveOrders = () => {
    const [orders, setOrders] = useState([]);
    const [orderLoading, setOrderLoading] = useState(true);
    const [ordersError, setOrdersError] = useState("");
    const [ordersPagination, setOrdersPagination] = useState({});
    const [fetchOrdersPage, setFetchOrdersPage] = useState(1);
    const [loadMore, setLoadMore] = useState(false);

    // Fetch active orders from API
    const fetchActiveOrders = async (page) => {
        try {
            setLoadMore(true);
            let { data } = await getActiveOrders(page)
         
            const incoming = data?.data?.orders || [];
            const pagination = data?.data?.pagination || {};
            setOrders((prev) => (page === 1 ? incoming : [...prev, ...incoming]));
            setOrdersPagination({ ...pagination, current_page: Number(pagination.current_page) });
            setOrderLoading(false);
            setLoadMore(false);
        } catch (e) {
            setOrdersError("Failed to load active orders.");
            setLoadMore(false);
            setOrderLoading(false);
        }
    };

    // Initial load (only on mount)
    useEffect(() => {
        fetchActiveOrders(fetchOrdersPage);
    }, []);

    // Pagination: load more when page changes
    useEffect(() => {
        if (fetchOrdersPage > 1) fetchActiveOrders(fetchOrdersPage);
        // eslint-disable-next-line
    }, [fetchOrdersPage]);

    const loadMoreOrders = () => {
        if (ordersPagination?.has_next_page) setFetchOrdersPage((prev) => prev + 1);
    };

    // ... render code goes below this ...

    return (
        <div className="active-orders-container">
            <h2>Active Orders</h2>
            {orderLoading ? (
                <div className="loader">Loading...</div>
            ) : ordersError ? (
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8 col-lg-6">
                        <div
                            className="d-flex flex-column justify-content-center align-items-center text-center"
                            style={{
                                minHeight: '60vh',
                                padding: '3rem 1.5rem'
                            }}
                        >
                            <div
                                className="mb-4"
                                style={{
                                    fontSize: '64px',
                                    width: '120px',
                                    height: '120px',
                                    borderRadius: '50%',
                                    background: 'linear-gradient(135deg, rgba(220, 53, 69, 0.1) 0%, rgba(220, 53, 69, 0.05) 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    border: '3px solid rgba(220, 53, 69, 0.2)',
                                    boxShadow: '0 8px 24px rgba(220, 53, 69, 0.15)'
                                }}
                            >
                                <i className="fas fa-exclamation-triangle text-danger" style={{ fontSize: '48px' }}></i>
                            </div>
                            <h2
                                className="fw-bold mb-3"
                                style={{
                                    fontSize: '28px',
                                    color: '#dc3545',
                                    letterSpacing: '-0.5px'
                                }}
                            >
                                Unable to Load Orders Details
                            </h2>
                            <p
                                className="text-muted mb-4"
                                style={{
                                    fontSize: '16px',
                                    maxWidth: '500px',
                                    lineHeight: '1.6',
                                    color: '#6c757d'
                                }}
                            >
                                {ordersError}
                            </p>
                            <button
                                onClick={() => {
                                    setOrdersError("");
                                    setOrderLoading(true);
                                    fetchActiveOrders(1);
                                }}
                                className="btn btn-danger px-5 py-3"
                                style={{
                                    borderRadius: '12px',
                                    fontSize: '16px',
                                    fontWeight: '600',
                                    boxShadow: '0 4px 12px rgba(220, 53, 69, 0.3)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => {
                                    e.currentTarget.style.transform = 'translateY(-2px)';
                                    e.currentTarget.style.boxShadow = '0 6px 16px rgba(220, 53, 69, 0.4)';
                                }}
                                onMouseLeave={(e) => {
                                    e.currentTarget.style.transform = 'translateY(0)';
                                    e.currentTarget.style.boxShadow = '0 4px 12px rgba(220, 53, 69, 0.3)';
                                }}
                            >
                                <i className="fas fa-redo me-2"></i>
                                Try Again
                            </button>
                        </div>
                    </div>
                </div>
            ) : (
                <>
                    <div className="orders-list">
                        {orders.map((order) => (
                            <div className="order-card" key={order._id}>
                                <div className="nft-preview">
                                    <img
                                        src={`/images/nft/${order.nft_details.resource_url}`}
                                        alt={order.nft_details.title}
                                        onError={(e) =>
                                            (e.target.src = "/images/default-avatar.svg")
                                        }
                                    />
                                </div>
                                <div className="order-info">
                                    <h3>{order.nft_details.title}</h3>
                                    <p>{order.nft_details.description}</p>
                                    <div>
                                        <span>Price:</span> {order.price} ETH
                                    </div>
                                    <div>
                                        <span>Status:</span> {order.status}
                                    </div>
                                    <div>
                                        <span>Order Hash:</span>{" "}
                                        <span className="hash">{order.orderHash}</span>
                                    </div>
                                    <div>
                                        <span>Created:</span>{" "}
                                        {new Date(order.timestamps.created_At).toLocaleString()}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    {ordersPagination?.has_next_page && (
                        <div className="pagination">
                            <center>
                                {loadMore ? (
                                    <div className="loader">Loading...</div>
                                ) : (
                                    <button
                                        onClick={loadMoreOrders}
                                        className="NftHistory__loadMoreBtn"
                                        disabled={loadMore}
                                    >
                                        Load More
                                    </button>
                                )}
                            </center>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default ActiveOrders;