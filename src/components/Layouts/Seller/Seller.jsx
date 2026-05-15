import React from 'react';
import { Link } from 'react-router-dom';

const REACT_APP_PROFILE_SERVICE = process.env.REACT_APP_PROFILE_SERVICE || 'http://localhost:4002';

export default ({seller}) => (
    <Link to={`/profile/${seller.user_name}`} className="col-xxl-2 col-xl-3 col-lg-4 col-md-4 col-sm-6 col-12 mb-3">
        <figure className="d-flex align-items-center mb-0">
            <img src={ seller.profile_image ? `${REACT_APP_PROFILE_SERVICE}/v1/profile/image/${seller.user_name}` : "images/user.png"} alt="image" className="img-fluid rounded-circle me-3" />
            <figcaption>
                <h5 className="mb-0">{ seller.display_name || seller.user_name }</h5>
                <label className="Fsize_12 fw-bold GreyColor">{seller.sale_price} NST</label>
            </figcaption>
        </figure>
    </Link>
)