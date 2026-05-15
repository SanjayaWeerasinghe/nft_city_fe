import React, { useEffect } from "react";
import { Modal } from "bootstrap";

const NftStepsModal = ({ visible, step, isError, messageList, isLoading, onClose }) => {
    console.log("Nft msss", messageList, step)

    useEffect(() => {
        const modalElement = document.getElementById("StepsModal");
        const modalInstance = Modal.getOrCreateInstance(modalElement);

        if (visible) {
            modalInstance.show();
        } else {
            modalInstance.hide();
        }

        // Cleanup: detach Bootstrap events when unmounting
        return () => {
            modalInstance.hide();
        };
    }, [visible]);

    const renderStepMessage = () => {
        if (isError) {
            return (
                <div className="text-center Fsize_16">
                    <h3 className="text-center">
                        <span className="far fa-times-circle fit-image text-danger" /> Information!
                    </h3>
                    <p className="text-danger d-block">{isError}</p>
                    <button
                        onClick={onClose}
                        type="button"
                        className="btn BtnBlack py-2 px-5"
                    >
                        OK
                    </button>
                </div>
            );
        }

        switch (step) {
            case 1:
                return (
                    <div className="text-center">
                        <h3>Saving Information</h3>
                        <p>Preparing for NFT Creation...</p>
                    </div>
                );
            case 2:
                return (
                    <div className="text-center">
                        <h3>Minting NFT Token</h3>
                        <p>Please wait, we are creating your NFT.</p>
                    </div>
                );
            case 3:
                return (
                    <div className="text-center">
                        <h3>Adding NFT Order</h3>
                        <p>Please wait, we are creating the new order.</p>
                    </div>
                );
            case 4:
                return (
                    <div className="text-center">
                        {messageList?.map((item, index) => (
                            <div key={index}>
                                <h3>
                                    <span className="fas fa-check-circle text-success" /> Success!
                                </h3>
                                <p>
                                    <strong>Message:</strong> {item.title}
                                    <br />
                                    <strong>Block Hash:</strong>{" "}
                                    <a
                                        className="WhiteForDarkMode break-all"
                                        target="_blank"
                                        rel="noreferrer"
                                        href={`${process.env.REACT_APP_NFT_EXPLORER}/block/${item.blockHash}`}
                                    >
                                        {item.blockHash}
                                    </a>
                                    {item.tokenId && (
                                        <p>
                                            <strong>Token ID:</strong> {item.tokenId}</p>
                                    )}
                                </p>
                            </div>
                        ))}
                        <button
                            onClick={()=>onClose(true)}
                            type="button"
                            className="btn BtnBlack py-2 px-5"
                        >
                            OK
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    return (
        <div
            className="modal fade"
            id="StepsModal"
            tabIndex="-1"
            data-bs-backdrop="static"
            data-bs-keyboard="false"
            aria-labelledby="StepsModalLabel"
            aria-hidden="true"
            onClick={(e) => {
                // Close when clicking backdrop
                if (e.target.id === "StepsModal" && onClose) onClose();
            }}
        >
            <div style={{ minWidth: "70%" }} className="modal-dialog modal-dialog-centered modal-lg">
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title" id="StepsModalLabel">
                            {isLoading ? "Processing..." : isError ? "Information" : "Done!"}{" "}
                            {isLoading && <i className="fas fa-asterisk fa-spin"></i>}
                        </h5>
                        {/* <button type="button" className="btn-close" onClick={onClose}></button> */}
                    </div>

                    <div className="modal-body">
                        <form id="msform">
                            <ul id="progressbar" className="ps-0">
                                <li className={step > 0 ? 'active' : ''} id="account"><strong>Saving Information</strong></li>
                                <li className={step > 1 ? 'active' : ''} id="personal"><strong>Mint NFT</strong></li>
                                <li className={step > 2 ? 'active' : ''} id="payment"><strong>Creating Order</strong></li>
                                <li className={step > 3 ? 'active' : ''} id="confirm"><strong>Finish</strong></li>
                            </ul>
                            {renderStepMessage()}
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NftStepsModal;
