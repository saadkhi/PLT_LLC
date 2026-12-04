import React from "react";
import PageHero from "@/components/site/PageHero";

export default function NotFound() {
    return (
        <PageHero
            title="This page has moved or never existed"
            lead="The link may be old, or the page was taken down. The home page and the menu above lead to everything on the site."
            primary={{ href: "/", label: "Go to the home page" }}
            secondary={{ href: "/contact", label: "Contact us" }}
        />
    );
}
