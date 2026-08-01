import { Link } from "react-router-dom";
import { Icon } from "../components/ui/Icon";
import { Button } from "../components/ui/Button";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-margin-mobile bg-background">
      <Icon name="restaurant" size={56} className="text-outline-variant mb-md" />
      <h1 className="text-headline-xl text-on-background mb-2">404</h1>
      <p className="text-body-lg text-on-surface-variant mb-lg">This page seems to be off the menu.</p>
      <Link to="/"><Button>Back to Home</Button></Link>
    </div>
  );
}
