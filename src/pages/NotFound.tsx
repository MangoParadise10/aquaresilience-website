import { Link } from "react-router-dom";
import { PageHero, Arrow } from "@/components/site/Blocks";

const NotFound = () => (
  <PageHero eyebrow={<em className="bracket">404</em>} title={<>This page drifted <b>out to sea.</b></>} lead="The page you are looking for does not exist or has moved.">
    <div className="ctas"><Link className="btn" to="/">Back to Home <Arrow /></Link></div>
  </PageHero>
);

export default NotFound;
