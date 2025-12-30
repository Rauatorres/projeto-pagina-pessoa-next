'use client'

import { useId } from "react";
import CommonStyle from "./CommonStyle";

import style from './textarea.module.css';

type TextInputProps = {
    name: string,
    title: string,
};

const TextInput = ({ name, title }: TextInputProps) => {
    const fieldId = useId();

    return (
        <label className="
            block
            mb-7
        " htmlFor={fieldId}>
            <p className="
                text-xl font-bold
            ">{title}</p>
            <textarea className={CommonStyle + style.textarea} id={fieldId} name={name} placeholder={'Deixe sua mensagem aqui...'} rows={8}>
            </textarea>
        </label>
    );
};

export default TextInput