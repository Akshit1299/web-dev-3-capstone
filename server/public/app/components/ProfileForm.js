import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import useForm from "../hooks/useForm.js";
import useAction from "../hooks/useAction.js";
import { useAuth } from "../context/AuthContext.js";
import Field from "./Field.js";
import { api } from "../services/api.js";
import { CATEGORIES } from "../services/format.js";
function ProfileForm() {
  const { user, setUser } = useAuth();
  const { busy, run } = useAction();
  const { values, setValues, bind } = useForm({
    name: user.name,
    phone: user.phone || "",
    city: user.city || "",
    bio: user.bio || "",
    photo: user.photo || "",
    budget: user.preferences?.budget || "",
    food: user.preferences?.food || "",
    interests: user.preferences?.interests || []
  });
  const toggle = (item) => setValues((current) => ({
    ...current,
    interests: current.interests.includes(item) ? current.interests.filter((value) => value !== item) : [...current.interests, item]
  }));
  const handleSubmit = (e) => {
    e.preventDefault();
    const { budget, food, interests, ...details } = values;
    const body = user.role === "traveller" ? { ...details, preferences: { budget, food, interests } } : details;
    run(async () => {
      const data = await api.put("/profile", body);
      setUser(data.user);
    }, "Profile saved");
  };
  return jsxs("form", { className: "card p-3", onSubmit: handleSubmit, children: [
    jsxs("div", { className: "d-flex align-items-center gap-3 mb-3", children: [
      values.photo && jsx("img", { src: values.photo, alt: "Profile", width: "64", height: "64", className: "rounded-circle", style: { objectFit: "cover" } }),
      jsxs("div", { children: [
        jsx("strong", { children: user.email }),
        jsx("div", { className: "small text-muted text-capitalize", children: user.role })
      ] })
    ] }),
    jsx(Field, { label: "Name", required: true, minLength: 2, maxLength: 60, ...bind("name") }),
    jsxs("div", { className: "row", children: [
      jsx(Field, { className: "col-sm-6 mb-3", label: "Phone", type: "tel", maxLength: 15, ...bind("phone") }),
      jsx(Field, { className: "col-sm-6 mb-3", label: "City", ...bind("city") })
    ] }),
    jsx(Field, { label: "Photo URL", ...bind("photo") }),
    jsx(Field, { label: "About", as: "textarea", rows: "2", maxLength: 400, ...bind("bio") }),
    user.role === "traveller" && jsxs(Fragment, { children: [
      jsxs("div", { className: "row", children: [
        jsx(Field, { className: "col-sm-6 mb-3", label: "Budget preference", as: "select", options: [["", "Not set"], ["budget", "Budget"], ["standard", "Standard"], ["luxury", "Luxury"]], ...bind("budget") }),
        jsx(Field, { className: "col-sm-6 mb-3", label: "Food preference", ...bind("food") })
      ] }),
      jsxs("div", { className: "mb-3", children: [
        jsx("div", { className: "form-label", children: "Interests" }),
        CATEGORIES.map((item) => jsxs("label", { className: "form-check form-check-inline", children: [
          jsx("input", { className: "form-check-input", type: "checkbox", checked: values.interests.includes(item), onChange: () => toggle(item) }),
          jsx("span", { className: "form-check-label", children: item })
        ] }, item))
      ] })
    ] }),
    jsx("button", { className: "btn btn-primary align-self-start", disabled: busy, children: "Save profile" })
  ] });
}
export {
  ProfileForm as default
};
