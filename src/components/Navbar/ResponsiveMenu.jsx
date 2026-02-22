import { motion,AnimatePresence } from "framer-motion";
import React from "react";
const ResponsiveMenu = ({ open}) => {
    return (
<AnimatePresence mode="wait">
    {
        open&&(
            <motion.div
            initial={{opacity:0,y:-100}}
            animate={{opacity:1,y:0}}
            exit={{opacity:0}}
            className="absolute top-20 left-0 w-full h-screen Z-20" >
            <div className="text-xl font-semibold uppercase bg-primary text-black py-10 m-6 round-3xl ">
                <ul className="flex flex-col justify-center items-center gap-10">
                    <li>Overview</li>
                    <li>interstes</li>
                    <li>contentType</li>
                    <li>contentFeed</li>
                    <li>social media</li>
                    <li>publish</li>
                </ul>

            </div>
            </motion.div>
        )
    }
    </AnimatePresence>
    )
};

export default ResponsiveMenu