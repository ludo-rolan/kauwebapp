import React from 'react';
import './textinput.css';

const TextInput = (props: { name: string, placeholder: string }) => {
    const { name, placeholder } = props
    const [text, setText] = React.useState('');

    return (
        <div>
            <input 
            name={name}
            type="text"
            placeholder={placeholder}
            className='text-input'
            onChange={(e) => setText(e.target.value)} />
            {text}
        </div>
    );
}

export default TextInput;
