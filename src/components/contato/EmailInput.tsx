'use client'

import { useId } from "react";

type EmailInputProps = {
    name: string,
    title: string,
    placeholder: string,
}

const EmailInput = ({ name, title }: EmailInputProps) => {
    const fieldId = useId();
    
    return (
        <label className="
            block
            mb-7
        " htmlFor={fieldId}>
            <p className="
                text-xl font-bold
            ">{title}</p>
            <input className="
                bg-neutral-700
                focus:outline-0 focus:bg-neutral-800
                py-3 px-5
                my-5
                rounded-xs
                w-[30vw]
            " id={fieldId} type="email" name={name} placeholder={"Ex: usuario@email.com"}/>
        </label>
    );
};

export default EmailInput