import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { useAuth } from "../../context/AuthContext.js";
import PageHeader from "../../components/PageHeader.js";
import ProfileForm from "../../components/ProfileForm.js";
import SavedTravellers from "../../components/SavedTravellers.js";
import PasswordForm from "../../components/PasswordForm.js";
function Profile() {
  const { user } = useAuth();
  return jsxs(Fragment, { children: [
    jsx(PageHeader, { title: "Profile and settings" }),
    jsxs("div", { className: "row g-4", children: [
      jsx("div", { className: "col-lg-7", children: jsx(ProfileForm, {}) }),
      jsxs("div", { className: "col-lg-5", children: [
        user.role === "traveller" && jsx(SavedTravellers, {}),
        jsx(PasswordForm, {})
      ] })
    ] })
  ] });
}
export {
  Profile as default
};
