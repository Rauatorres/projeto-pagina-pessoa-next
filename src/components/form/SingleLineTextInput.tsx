'use client'

import { useId } from "react";
import CommonStyle from "./CommonStyle";

type TextInputProps = {
    type: string,
    name: string,
    title: string,
    placeholder: string,
};

const TextInput = ({ type, name, title, placeholder }: TextInputProps) => {
    const fieldId = useId();

    switch(type){
        case "text":
            break;
        case "email":
            break;
        case "password":
            break;
        default:
            type = "text"
    }
    
    return (
        <label className="
            block
            mb-7
        " htmlFor={fieldId}>
            <p className="
                text-xl font-bold
            ">{title}</p>
            <input className={CommonStyle} id={fieldId} type={type} name={name} placeholder={placeholder}/>
        </label>
    );
};

export default TextInput