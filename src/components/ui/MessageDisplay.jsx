import React from "react";


const MessageDisplay = ({ message, visible}) => {
    return(

        <div className="mt-4">
            {/*Conditional Rendering */}
            {visible ?(
                <p className='text-gray-600 font-semibold'>{message}</p>
            ) : (
                <p className='text-gray-400 italic'>Nakatago na ako.</p>
            )}
        </div>
        
        
    );
};

export default MessageDisplay;