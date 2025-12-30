import Navbar from "./Navbar";

const Header = () => {
    return (
        <header className="
            flex justify-between
            px-20 py-5
            bg-neutral-950/90
            sticky top-0
            w-full
            z-1
        ">
            <h1>Rauã Torres Fullstack Developer</h1>
            <Navbar />
        </header>
    )
};

export default Header