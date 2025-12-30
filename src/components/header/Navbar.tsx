import Link from "next/link";
import Navlink from "./Navlink";

const Navbar = () => {
    return (
        <nav className="flex">
            <Navlink url="" name="home" />
            <Navlink url="projetos" name="projetos" />
            <Navlink url="contato" name="contato" />
        </nav>
    );
};

export default Navbar