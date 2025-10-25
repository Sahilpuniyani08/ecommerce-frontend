import React from 'react'

const Heading = ({ text, className }) => {
    
    return (
        <h1 className={`text-3xl sm:text-4xl font-playfair font-bold text-textPrimary ${className}`}>{text}</h1>
    )
}

export default Heading