import React from 'react';
import './button.css';

type ButtonType = "submit" | "button" | "reset" | undefined;

const Button = (props: { type: ButtonType, text: string, onClick: () => void }) => {

    const { type, text, onClick } = props;

    return (
        <button
            type={type}
            onClick={onClick}
            className="button">
            {text}
        </button>
    );
}

export default Button;
