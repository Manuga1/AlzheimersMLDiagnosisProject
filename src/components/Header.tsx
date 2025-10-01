import { Link } from "react-router-dom";
import { Home } from "lucide-react";

interface HeaderProps {
  visible: boolean;
}

const Header = ({ visible }: HeaderProps) => {
  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        visible ? "translate-y-0 opacity-100" : "-translate-y-full opacity-0"
      }`}
    >
      <div className="flex items-center justify-between px-6 py-4 bg-background/80 backdrop-blur-sm border-b border-border/50">
        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
          <span className="text-primary font-bold text-sm">Logo</span>
        </div>
        <Link
          to="/"
          className="flex items-center gap-2 text-foreground hover:text-primary transition-colors duration-300"
        >
          <Home size={20} />
          <span className="font-medium">Home</span>
        </Link>
      </div>
    </header>
  );
};

export default Header;
