'use client'

import type { Project } from "@/src/utils/projects";
import Image from "next/image";
import { useState } from "react";
import { FaCaretDown, FaCaretUp, FaExternalLinkAlt } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io";

const ProjectCard = ( {
    title,
    img,
    src,
    github,
    desc,   
    technologies
}: Project ) => {
    const [isMinimized, setIsMinimized] = useState(true);

    function showOrMinimize(){
        if(isMinimized){
            setIsMinimized(false);
        }else{
            setIsMinimized(true);
        }
    }

    return (
        <div className="
            bg-neutral-950 
            w-3xl
            py-13 px-16
            my-10
            rounded-lg
        ">
            <div>
                <h3 className="text-3xl my-5">{title}</h3>
                <p className="mb-17 text-neutral-400">{desc}</p>
                <div className="
                    w-full h-90 relative
                ">
                    <Image src={img} alt="imagem de projeto genérico" fill/>
                </div>
            </div>
            <div className={`
                ${isMinimized ? "h-0 overflow-hidden " : "mb-20"}
            `}>
                <div className="
                    mt-10
                    flex justify-between
                ">
                    <a className="flex items-center border-b-2 border-transparent hover:border-white" href={src}>acessar projeto <FaExternalLinkAlt className="inline ml-3" /></a>
                    <a className="flex items-center" href={github}>acessar código do projeto <IoLogoGithub className="inline ml-3" /></a>
                </div>
                <div className="my-8">
                    {
                        technologies.map((technology, index) => {
                            return (
                                <span className="
                                    bg-neutral-100
                                    text-black text-xs font-semibold
                                    mr-5
                                    py-1.5 px-3
                                    rounded-sm
                                " key={index}>{technology}</span>
                            );
                        })
                    }
                </div>
            </div>
            <button className="
                cursor-pointer
                bg-neutral-800
                block
                my-10 mx-auto
                w-full
                p-5
                text-lg
                rounded-lg
            " onClick={showOrMinimize} >{isMinimized ? `mostrar mais` : `mostrar menos`} <span>{isMinimized ? <FaCaretDown className="inline" /> : <FaCaretUp className="inline" />}</span></button>
        </div>
    );
};

export default ProjectCard
