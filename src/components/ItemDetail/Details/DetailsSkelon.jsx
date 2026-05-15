import React from "react";
import "../NFTDetailDesign.css";
import SkeletonLoading from "../../Layouts/SkeletonLoading/SkeletonLoading";

const DetailsSkelon = () => {
    return (
        <div
            className="tab-pane fade"
            id="details"
            role="tabpanel"
            aria-labelledby="details-tab"
        >
            <div className="mb-3">
                <SkeletonLoading style={{ width: 120, height: 16, marginBottom: 8, display: "block" }} />
                <SkeletonLoading style={{ width: "100%", height: 14, marginBottom: 4, display: "block" }} />
                <SkeletonLoading style={{ width: "90%", height: 14, marginBottom: 4, display: "block" }} />
                <SkeletonLoading style={{ width: "80%", height: 14, display: "block" }} />
            </div>

            <div className="mb-3">
                <SkeletonLoading style={{ width: 100, height: 16, marginBottom: 8, display: "block" }} />
                <div className="NFTDetailDesign__attributes d-flex flex-wrap gap-3">
                    <div className="NFTDetailDesign__attr enhanced-tile">
                        {new Array(4).fill(1).map((_, i) => (
                            <SkeletonLoading key={i} style={{ width: 80, height: 12, marginBottom: 6, display: "block" }} />
                        ))}
                    </div>
                </div>
            </div>

            <div className="row g-3">
                <div className="col-6 col-md-4">
                    <SkeletonLoading style={{ width: 100, height: 12, marginBottom: 4, display: "block" }} />
                    <SkeletonLoading style={{ width: 80, height: 14, display: "block" }} />
                </div>
                <div className="col-6 col-md-4">
                    <SkeletonLoading style={{ width: 90, height: 12, marginBottom: 4, display: "block" }} />
                    <SkeletonLoading style={{ width: 120, height: 14, display: "block" }} />
                </div>
                <div className="col-6 col-md-4">
                    <SkeletonLoading style={{ width: 130, height: 12, marginBottom: 4, display: "block" }} />
                    <SkeletonLoading style={{ width: 60, height: 14, display: "block" }} />
                </div>
            </div>
        </div>
    );
};

export default DetailsSkelon;