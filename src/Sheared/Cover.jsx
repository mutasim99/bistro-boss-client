import React from 'react';
import { Parallax } from 'react-parallax';

const Cover = ({ image, title }) => {
    return (
        <Parallax
            blur={{ min: -30, max: 30 }}
            bgImage={image}
            bgImageAlt="the dog"
            strength={-200}
        >
            <div
                className="hero h-[700px]"
            >
                <div className="hero-content text-neutral-content text-center bg-neutral-50/20 w-3/6">
                    <div className="max-w-md">
                        <h1 className="mb-5 text-5xl font-bold uppercase">{title}</h1>
                        <p className="mb-5">
                            Provident cupiditate voluptatem et in. Quaerat fugiat ut assumenda excepturi exercitationem
                            quasi.
                        </p>
                        <button className="btn btn-primary">Get Started</button>
                    </div>
                </div>
            </div>
        </Parallax>
    );
};

export default Cover;