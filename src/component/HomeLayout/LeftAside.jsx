import React, { Suspense } from 'react';
import Categorious from '../Categorious';

const LeftAside = () => {
    return (
        <div>
           <Suspense fallback={<span className="loading loading-ring loading-xl"></span>}>
            <Categorious></Categorious>
           </Suspense>
        </div>
    );
};

export default LeftAside;