import React from 'react';

const SectionTitle = ({heading, subHeading}) => {
    return (
        <div className='mb-24 w-4/12 mx-auto text-center'>
            <p className='text-[#D99904] mb-1.5'>--- {subHeading} ---</p>
            <h3 className='uppercase border-y-4 border-[#E8E8E8] py-3 text-3xl'>{heading}</h3>
        </div>
    );
};

export default SectionTitle;