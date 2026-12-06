import { useAuth } from '../../context/AuthContext.jsx';
import PageHeader from '../../components/PageHeader.jsx';
import ProfileForm from '../../components/ProfileForm.jsx';
import SavedTravellers from '../../components/SavedTravellers.jsx';
import PasswordForm from '../../components/PasswordForm.jsx';

export default function Profile() {
  const { user } = useAuth();

  return (
    <>
      <PageHeader title="Profile and settings" />
      <div className="row g-4">
        <div className="col-lg-7"><ProfileForm /></div>
        <div className="col-lg-5">
          {user.role === 'traveller' && <SavedTravellers />}
          <PasswordForm />
        </div>
      </div>
    </>
  );
}
