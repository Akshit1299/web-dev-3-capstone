import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { Link, useParams } from "react-router-dom";
import useFetch from "../../hooks/useFetch.js";
import useAction from "../../hooks/useAction.js";
import { useAuth } from "../../context/AuthContext.js";
import AsyncContent from "../../components/AsyncContent.js";
import Gallery from "../../components/Gallery.js";
import PackageCard from "../../components/PackageCard.js";
import SmartImage from "../../components/SmartImage.js";
import EmptyState from "../../components/EmptyState.js";
import { api } from "../../services/api.js";
import { imageOf } from "../../services/format.js";
function DestinationDetails() {
  const { id } = useParams();
  const request = useFetch(`/destinations/${id}`);
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const saved = user?.savedDestinations?.includes(id);
  const toggleSave = () => run(async () => {
    const data = saved ? await api.delete(`/profile/saved/${id}`) : await api.post(`/profile/saved/${id}`);
    setUser(data.user);
  }, saved ? "Removed from saved places" : "Destination saved");
  return jsx(AsyncContent, { request, children: ({ destination, packages }) => jsxs(Fragment, { children: [
    jsxs("div", { className: "detail-hero", children: [
      jsx(SmartImage, { src: imageOf(destination), alt: destination.name }),
      jsxs("div", { className: "container", children: [
        jsx("h1", { children: destination.name }),
        jsxs("p", { className: "mb-0", children: [
          destination.country,
          ", ",
          destination.category
        ] })
      ] })
    ] }),
    jsxs("div", { className: "container py-4", children: [
      jsxs("div", { className: "row g-4", children: [
        jsxs("div", { className: "col-lg-8", children: [
          jsxs("h2", { className: "h4", children: [
            "About ",
            destination.name
          ] }),
          jsx("p", { children: destination.description }),
          destination.images.length > 1 && jsx(Gallery, { images: destination.images, alt: destination.name })
        ] }),
        jsx("div", { className: "col-lg-4", children: jsxs("div", { className: "card p-3", children: [
          jsxs("dl", { className: "fact-list mb-3", children: [
            jsx("dt", { children: "Best time to visit" }),
            jsx("dd", { children: destination.bestSeason }),
            jsx("dt", { children: "Category" }),
            jsx("dd", { className: "mb-0", children: destination.category })
          ] }),
          jsxs("div", { className: "d-flex flex-wrap gap-2", children: [
            user?.role === "traveller" && jsxs(Fragment, { children: [
              jsx(Link, { className: "btn btn-primary", to: `/trips/new?destination=${destination._id}`, children: "Plan a trip" }),
              jsx("button", { className: "btn btn-outline-primary", disabled: busy, onClick: toggleSave, children: saved ? "Unsave" : "Save" })
            ] }),
            !user && jsx(Link, { className: "btn btn-primary", to: "/login", children: "Log in to plan a trip" })
          ] })
        ] }) })
      ] }),
      jsx("h2", { className: "h4 mt-5 mb-3", children: "Packages and services here" }),
      packages.length ? jsx("div", { className: "row g-4", children: packages.map((pack) => jsx("div", { className: "col-sm-6 col-lg-4", children: jsx(PackageCard, { pack }) }, pack._id)) }) : jsx(EmptyState, { message: "No packages are listed for this destination yet" })
    ] })
  ] }) });
}
export {
  DestinationDetails as default
};
