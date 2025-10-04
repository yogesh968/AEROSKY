import { Link } from "react-router-dom";

const Header = () => {
  return (
    <header className="bg-background/80 backdrop-blur-md border-b border-border py-2">
      <div className="container mx-auto px-4">
        <div className="flex items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="text-2xl font-bold text-primary">AEROSKY</div>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Header;