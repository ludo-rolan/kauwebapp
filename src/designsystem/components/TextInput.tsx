import { useState } from 'react';
import './textinput.css';

const TextInput = (props: { name: string, placeholder: string, className: string }) => {
    const { name, placeholder, className } = props
    const [text, setText] = useState('');

    return (
        <div>
            <input 
            name={name}
            type="text"
            placeholder={placeholder}
            className={'textinput ' + className}
            onChange={(e) => {setText(e.target.value); console.log(text)}}
            onSubmit={() => setText('')} />
        </div>
    );
}

export default TextInput;
