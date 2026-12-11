import React from 'react';
import './button.css';

type ButtonType = "submit" | "button" | "reset" | undefined;

const Button = (props: { type: ButtonType, text: string, className: string, onClick: () => void }) => {

    const { type, text, className, onClick } = props;

    return (
        <button
            type={type}
            onClick={onClick}
            className={"button " + className}>
            {text}
        </button>
    );
}

export default Button;
