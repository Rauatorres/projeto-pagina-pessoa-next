import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import SocialLink from "./SocialLink";

const Footer = () => {
    return (
        <footer className="
        bg-neutral-950
        px-10 py-12
        flex justify-center items-center
        ">
            <p><span className="text-neutral-300">Criado por</span> <strong>Rauã Torres</strong></p>
            <div className="flex ml-2">
                <SocialLink url="#" icon={<FaLinkedinIn />} />
                <SocialLink url="#" icon={<FaGithub />} />
            </div>
        </footer>
    );
};

export default Footer