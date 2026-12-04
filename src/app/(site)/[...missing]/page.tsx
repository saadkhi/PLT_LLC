import { notFound } from "next/navigation";

// Any address no page matches lands here, so it gets the site's own 404 inside the site layout.
export default function Missing() {
    notFound();
}
