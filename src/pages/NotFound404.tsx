import React from 'react';

const NotFound404 = () => {

    const notFoundStyle: React.CSSProperties = {
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh',
        fontSize: '2rem',
    };

    return (
        <div style={ notFoundStyle }>
            404 Not Found
        </div>
    );
}

export default NotFound404;
