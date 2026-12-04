import React from "react";
import PageHero from "@/components/site/PageHero";

export default function NotFound() {
    return (
        <PageHero
            label="Error 404"
            title="Lost in the noise"
            lead="This page has moved or never existed. The link may be old, or the page was taken down. The menu leads to everything on the site."
            facts={[{ label: "Status", value: "404, page not found" }]}
            action={{ href: "/", label: "Go to the home page" }}
        />
    );
}
