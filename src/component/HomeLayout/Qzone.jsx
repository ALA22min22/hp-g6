import React from 'react';
import swimming from '../../assets/swimming.png'
import classRoom from '../../assets/class.png'
import playground from '../../assets/playground.png'
import bg from '../../assets/bg.png'


const Qzone = () => {
    return (
        <div>
            
            <div className='grid grid-cols-1 gap-6'>
                <div className='grid grid-cols-1 gap-6 bg-base-200 p-3 rounded-lg'>
                    <h3 className='font-bold'>Q-Zone</h3>
                    <img src={swimming} alt="" />
                    <img src={classRoom} alt="" />
                    <img src={playground} alt="" />
                </div>
                <img src={bg} alt="" />
            </div>
        </div>
    );
};

export default Qzone;