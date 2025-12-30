type SocialLinkProps = {
    url: string,
    icon: React.ReactNode
}

const SocialLink = ({ url, icon } : SocialLinkProps) => {
    return (
        <a className="ml-4 text-xl" href={url} target="__blank">{icon}</a>
    );
};

export default SocialLink