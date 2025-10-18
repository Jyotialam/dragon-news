import React from 'react';
import SocialLogin from './SocialLogin';
import FindUs from './FindUs';
import QZone from './QZone';
import BlankImg from './BlankImg';

const RightAside = () => {
    return (
        <div className='space-y-8'>
            <SocialLogin/>
            <FindUs/>
            <QZone/>
            <BlankImg/>
        </div>
    );
};

export default RightAside;